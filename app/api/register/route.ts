import {randomUUID} from "node:crypto";
import {after, NextRequest, NextResponse} from "next/server";
import {getWriteClient} from "@/sanity/lib/writeClient";
import {CURRENT_SEASON} from "@/sanity/lib/seasons";
import {sendEmail} from "@/app/lib/mail";
import {verifyTurnstile} from "@/app/lib/turnstile";
import {REGISTRATION_OPEN} from "@/app/data/registration";

export const maxDuration = 60;

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const ALLOWED_DOCUMENT_TYPES = [...ALLOWED_IMAGE_TYPES, "application/pdf"];
const VALID_DOCUMENT_TYPES = ["id", "citizenship", "birthcertificate"];

interface PendingMember {
  fullName: string;
  email: string;
  phone: string;
  documentType: string;
  document: File;
}

async function uploadAsset(
  kind: "image" | "file",
  file: File,
  filename: string,
) {
  const buffer = Buffer.from(await file.arrayBuffer());
  return getWriteClient().assets.upload(kind, buffer, {
    filename,
    contentType: file.type,
  });
}

function errorResponse(error: string, status: number) {
  return NextResponse.json({error}, {status});
}

export async function POST(request: NextRequest) {
  // Also stops submissions from forms that were already open in a browser.
  if (!REGISTRATION_OPEN) {
    return errorResponse(
      "Registration is closed. We are no longer accepting new teams.",
      403,
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch (error) {
    console.error("Registration: could not read form data", error);
    return errorResponse(
      "Your upload did not reach us completely. Please check your internet connection and try again.",
      400,
    );
  }

  try {

    const turnstileOk = await verifyTurnstile(
      formData.get("turnstileToken") as string | null,
      request.headers.get("cf-connecting-ip"),
    );
    if (!turnstileOk) {
      return NextResponse.json(
        {error: "Verification failed. Please try again."},
        {status: 400},
      );
    }

    const teamName = (formData.get("teamName") as string)?.trim();
    if (!teamName) {
      return NextResponse.json(
        {error: "Team name is required"},
        {status: 400},
      );
    }

    const institution = (formData.get("institution") as string)?.trim();
    const address = (formData.get("address") as string)?.trim();
    if (!institution || !address) {
      return NextResponse.json(
        {error: "College/institution name and address are required"},
        {status: 400},
      );
    }

    const memberCount = parseInt(formData.get("memberCount") as string) || 3;
    if (memberCount < 1 || memberCount > 4) {
      return NextResponse.json(
        {error: "Team must have between 1 and 4 members"},
        {status: 400},
      );
    }

    const paymentScreenshot = formData.get("paymentScreenshot") as File | null;
    if (!paymentScreenshot) {
      return NextResponse.json(
        {error: "Payment screenshot is required"},
        {status: 400},
      );
    }
    if (paymentScreenshot.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        {error: "Payment screenshot exceeds 5MB limit"},
        {status: 400},
      );
    }
    if (!ALLOWED_IMAGE_TYPES.includes(paymentScreenshot.type)) {
      return NextResponse.json(
        {error: "Invalid payment screenshot type. Only JPG, PNG allowed."},
        {status: 400},
      );
    }

    const members: PendingMember[] = [];
    for (let i = 1; i <= memberCount; i++) {
      const fullName = (formData.get(`member${i}_name`) as string)?.trim();
      const email = (formData.get(`member${i}_email`) as string)
        ?.toLowerCase()
        .trim();
      const phone = (formData.get(`member${i}_phone`) as string)?.trim();
      const documentType = formData.get(`member${i}_documentType`) as string;
      const document = formData.get(`member${i}_document`) as File | null;

      if (!fullName || !email || !phone || !documentType || !document) {
        return NextResponse.json(
          {error: `All fields are required for member ${i}`},
          {status: 400},
        );
      }
      if (!VALID_DOCUMENT_TYPES.includes(documentType)) {
        return NextResponse.json(
          {error: `Invalid document type for member ${i}`},
          {status: 400},
        );
      }
      if (document.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          {error: `Document for member ${i} exceeds 5MB limit`},
          {status: 400},
        );
      }
      if (!ALLOWED_DOCUMENT_TYPES.includes(document.type)) {
        return NextResponse.json(
          {
            error: `Invalid file type for member ${i}. Only PDF, JPG, PNG allowed.`,
          },
          {status: 400},
        );
      }

      members.push({fullName, email, phone, documentType, document});
    }

    const paymentUpload = uploadAsset(
      "image",
      paymentScreenshot,
      `payment-${Date.now()}-${paymentScreenshot.name}`,
    );
    const memberUploads = members.map((member, index) =>
      uploadAsset(
        "file",
        member.document,
        `member${index + 1}-${Date.now()}-${member.document.name}`,
      ),
    );
    const [paymentResult, ...memberResults] = await Promise.allSettled([
      paymentUpload,
      ...memberUploads,
    ]);

    if (paymentResult.status === "rejected") {
      console.error("Registration: payment screenshot upload failed", {
        teamName,
        name: paymentScreenshot.name,
        type: paymentScreenshot.type,
        size: paymentScreenshot.size,
        error: paymentResult.reason,
      });
      return errorResponse(
        "We could not read your payment screenshot. Please upload a normal JPG or PNG screenshot and try again.",
        400,
      );
    }
    const failedMember = memberResults.findIndex(
      (result) => result.status === "rejected",
    );
    if (failedMember !== -1) {
      const failed = memberResults[failedMember] as PromiseRejectedResult;
      const document = members[failedMember].document;
      console.error("Registration: member document upload failed", {
        teamName,
        member: failedMember + 1,
        name: document.name,
        type: document.type,
        size: document.size,
        error: failed.reason,
      });
      return errorResponse(
        `We could not upload the document for member ${failedMember + 1}. Please try again, or upload a different JPG, PNG or PDF.`,
        502,
      );
    }
    const paymentAsset = paymentResult.value;
    const memberAssets = memberResults.map(
      (result) =>
        (result as PromiseFulfilledResult<Awaited<typeof paymentUpload>>).value,
    );

    const registration = await getWriteClient().create({
      _type: "teamRegistration",
      teamName,
      institution,
      address,
      season: CURRENT_SEASON,
      status: "pending",
      registeredAt: new Date().toISOString(),
      paymentVerified: false,
      paymentScreenshot: {
        _type: "image",
        asset: {_type: "reference", _ref: paymentAsset._id},
      },
      members: members.map((member, index) => ({
        _key: randomUUID(),
        _type: "registrationMember",
        fullName: member.fullName,
        email: member.email,
        phone: member.phone,
        documentType: member.documentType,
        document: {
          _type: "file",
          asset: {_type: "reference", _ref: memberAssets[index]._id},
        },
      })),
    });

    const emailPromises = members.map((member) =>
      sendEmail({
        to: member.email,
        subject: `Registration Received - Godawari Hacks`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h1 style="color: #084750; text-align: center;">Registration Received!</h1>
            <p>Hello ${member.fullName},</p>
            <p>Thank you for registering your team <strong>${teamName}</strong> for Godawari Hacks!</p>
            <p>We have received your registration details and payment screenshot. Our team will review your submission and update your status within 24-48 hours.</p>
            <div style="background: #fdfaf0; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #f59e0b;">
              <p style="margin: 0; color: #92400e;"><strong>Status:</strong> Your registration is currently <strong>Pending Review</strong>.</p>
            </div>
            <p>Once approved, you will receive another email with further instructions and an invitation to our official Discord server.</p>
            <p>Best regards,<br>The Godawari Hacks Team</p>
          </div>
        `,
      }),
    );

    after(() =>
      Promise.all(emailPromises).catch((err) =>
        console.error("Error sending registration confirmation emails:", err),
      ),
    );

    return NextResponse.json(
      {
        success: true,
        message: "Team registration successful",
        team: {
          id: registration._id,
          team_name: registration.teamName,
          status: registration.status,
          registration_date: registration.registeredAt,
        },
        members: members.map((member) => ({
          name: member.fullName,
          email: member.email,
          phone: member.phone,
        })),
      },
      {status: 201},
    );
  } catch (error) {
    console.error("Registration error:", error);
    return errorResponse(
      "Something went wrong on our side while saving your registration. Please try again in a minute. If it keeps failing, contact the organizers.",
      500,
    );
  }
}

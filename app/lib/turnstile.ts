export async function verifyTurnstile(token: string | null, ip: string | null) {
  const secret = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("CLOUDFLARE_TURNSTILE_SECRET_KEY is not set");
    return false;
  }
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body },
  );
  const result = (await res.json()) as {
    success?: boolean;
    "error-codes"?: string[];
  };
  if (result.success !== true) {
    console.error("Turnstile verification failed:", result["error-codes"]);
  }
  return result.success === true;
}

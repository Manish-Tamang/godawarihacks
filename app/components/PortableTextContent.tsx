import Image from "next/image";
import Link from "next/link";
import {
  PortableText,
  type PortableTextComponents,
  type PortableTextBlock,
} from "@portabletext/react";
import { urlFor } from "@/sanity/lib/image";
import type { RichTextValue } from "@/sanity/lib/portable-text";
import { cx } from "../lib/utils";
import { blockText, headingId } from "../lib/heading-id";
import { CopyButton } from "./ui/copy-button";

/**
 * Shared Portable Text renderer used everywhere rich text from Sanity is shown.
 * Keeps marks, lists, blockquotes, links and inline images rendering
 * consistently across the site. Text colour is inherited from the wrapping
 * element so each section can style its own tone.
 *
 * The `types` entries below cover every member of the `blogContent` schema
 * (sanity/schemaTypes/objects/blogContent.ts). A block whose `_type` has no
 * entry here renders as nothing, so the two lists have to stay in step.
 */

const BUTTON_VARIANTS: Record<string, string> = {
  primary: "border border-brand bg-brand text-white hover:bg-brand-light",
  secondary:
    "border border-transparent bg-neutral-100 text-neutral-900 hover:bg-neutral-200",
  outline:
    "border border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400",
  link: "text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand",
};

const CALLOUT_TONES: Record<
  string,
  { wrapper: string; title: string; icon: string; path: string }
> = {
  info: {
    wrapper: "border-sky-200 bg-sky-50/70",
    title: "text-sky-950",
    icon: "text-sky-600",
    path: "M8 7.25v3.5M8 5.25h.01M14.25 8A6.25 6.25 0 1 1 1.75 8a6.25 6.25 0 0 1 12.5 0Z",
  },
  tip: {
    wrapper: "border-amber-200 bg-amber-50/70",
    title: "text-amber-950",
    icon: "text-amber-600",
    path: "M6 12.25h4M6.5 14.25h3M8 1.75a4.25 4.25 0 0 0-2.5 7.69c.36.26.5.6.5.93v.38h4v-.38c0-.33.14-.67.5-.93A4.25 4.25 0 0 0 8 1.75Z",
  },
  warning: {
    wrapper: "border-red-200 bg-red-50/70",
    title: "text-red-950",
    icon: "text-red-600",
    path: "M8 6v3M8 11.25h.01M6.9 2.4 1.6 11.6a1.25 1.25 0 0 0 1.1 1.9h10.6a1.25 1.25 0 0 0 1.1-1.9L9.1 2.4a1.25 1.25 0 0 0-2.2 0Z",
  },
  success: {
    wrapper: "border-emerald-200 bg-emerald-50/70",
    title: "text-emerald-950",
    icon: "text-emerald-600",
    path: "m5.5 8.25 1.75 1.75 3.25-3.75M14.25 8A6.25 6.25 0 1 1 1.75 8a6.25 6.25 0 0 1 12.5 0Z",
  },
};

const LANGUAGE_LABELS: Record<string, string> = {
  bash: "Terminal",
  json: "JSON",
  javascript: "JavaScript",
  typescript: "TypeScript",
  tsx: "TSX",
  html: "HTML",
  css: "CSS",
  python: "Python",
  sql: "SQL",
  diff: "Diff",
  markdown: "Markdown",
  yaml: "YAML",
};

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

/** Turns a YouTube or Vimeo watch URL into its embeddable equivalent. */
function toEmbedUrl(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "");

  if (host === "youtu.be") {
    const id = url.pathname.slice(1);
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }

  if (host === "youtube.com" || host === "m.youtube.com") {
    const id = url.searchParams.get("v") || url.pathname.split("/").pop();
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean).pop();
    return id ? `https://player.vimeo.com/video/${id}` : null;
  }

  return null;
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-4 last:mb-0">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-brand/40 pl-4 text-neutral-700">
        {children}
      </blockquote>
    ),
    h2: ({ children, value }) => {
      const id = headingId(blockText(value));
      return (
        <h2
          id={id || undefined}
          className="group mb-3 mt-12 scroll-mt-24 text-balance font-display text-2xl font-medium tracking-tight text-neutral-900 first:mt-0 md:text-[1.75rem]"
        >
          {children}
          {id && (
            <a
              href={`#${id}`}
              aria-label="Link to this section"
              className="ml-2 text-neutral-300 opacity-0 transition-opacity hover:text-brand group-hover:opacity-100"
            >
              #
            </a>
          )}
        </h2>
      );
    },
    h3: ({ children, value }) => {
      const id = headingId(blockText(value));
      return (
        <h3
          id={id || undefined}
          className="mb-2 mt-8 scroll-mt-24 font-display text-xl font-medium tracking-tight text-neutral-900 first:mt-0"
        >
          {children}
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4 className="mb-2 mt-5 text-lg font-medium text-neutral-900 first:mt-0">
        {children}
      </h4>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 list-disc space-y-1.5 pl-6 marker:text-neutral-400">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 list-decimal space-y-1.5 pl-6 marker:font-mono marker:text-sm marker:text-neutral-500">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-neutral-900">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => (
      <span className="underline underline-offset-2">{children}</span>
    ),
    "strike-through": ({ children }) => (
      <s className="line-through">{children}</s>
    ),
    highlight: ({ children }) => (
      <mark className="rounded bg-yellow-100 px-1 text-inherit">
        {children}
      </mark>
    ),
    code: ({ children }) => (
      <code className="rounded-md border border-neutral-200 bg-neutral-50 px-1 py-0.5 font-mono text-[0.85em] text-neutral-900">
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      const newTab =
        value?.openInNewTab === true ||
        (value?.openInNewTab === undefined && /^https?:\/\//.test(href));
      return (
        <a
          href={href}
          className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const url = urlFor(value).width(1600).fit("max").auto("format").url();
      const dimensions = value.asset?.metadata?.dimensions as
        | { width?: number; height?: number }
        | undefined;
      const width = dimensions?.width ?? 1600;
      const height = dimensions?.height ?? 900;
      return (
        <figure className="my-8">
          <Image
            src={url}
            alt={typeof value.alt === "string" ? value.alt : ""}
            width={1600}
            height={Math.round((1600 * height) / width)}
            className="h-auto w-full rounded-xl border border-neutral-200"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          {typeof value.caption === "string" && value.caption ? (
            <figcaption className="mt-2 text-center text-sm text-neutral-600">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },

    buttonGroup: ({ value }) => {
      const buttons = Array.isArray(value?.buttons) ? value.buttons : [];
      if (buttons.length === 0) return null;

      return (
        <div
          className={cx(
            "my-6 flex flex-wrap gap-3",
            value?.align === "center" && "justify-center",
          )}
        >
          {buttons.map(
            (
              button: {
                _key?: string;
                label?: string;
                href?: string;
                variant?: string;
                openInNewTab?: boolean;
              },
              index: number,
            ) => {
              const href = button.href;
              if (!button.label || !href) return null;

              const className = cx(
                "inline-flex h-10 items-center justify-center rounded-lg px-5 text-sm font-medium transition-all",
                BUTTON_VARIANTS[button.variant ?? "primary"] ??
                  BUTTON_VARIANTS.primary,
              );

              if (isInternal(href) && !button.openInNewTab) {
                return (
                  <Link
                    key={button._key ?? index}
                    href={href}
                    className={className}
                  >
                    {button.label}
                  </Link>
                );
              }

              return (
                <a
                  key={button._key ?? index}
                  href={href}
                  className={className}
                  {...(button.openInNewTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {button.label}
                </a>
              );
            },
          )}
        </div>
      );
    },

    callout: ({ value }) => {
      const tone = CALLOUT_TONES[value?.tone ?? "info"] ?? CALLOUT_TONES.info;
      return (
        <aside
          className={cx(
            "my-6 flex gap-3 rounded-xl border px-4 py-3.5",
            tone.wrapper,
          )}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cx("mt-1 size-4 shrink-0", tone.icon)}
            aria-hidden
          >
            <path d={tone.path} />
          </svg>
          <div className="min-w-0 text-[0.95rem] leading-7 text-neutral-700">
            {typeof value?.title === "string" && value.title ? (
              <p className={cx("font-semibold", tone.title)}>{value.title}</p>
            ) : null}
            <PortableTextContent
              value={value?.body as RichTextValue | undefined}
            />
          </div>
        </aside>
      );
    },

    contentTable: ({ value }) => {
      const rows: Array<{ _key?: string; cells?: string[] }> = Array.isArray(
        value?.rows,
      )
        ? value.rows
        : [];
      if (rows.length === 0) return null;

      const hasHeader = value?.hasHeaderRow !== false;
      const [first, ...rest] = rows;
      const bodyRows = hasHeader ? rest : rows;

      return (
        <figure className="my-6 w-full overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm md:text-base">
            {hasHeader && (
              <thead>
                <tr>
                  {(first.cells ?? []).map((cell, index) => (
                    <th
                      key={index}
                      scope="col"
                      className="border border-neutral-200 bg-neutral-50 px-3 py-2 font-medium text-neutral-900"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {bodyRows.map((row, rowIndex) => (
                <tr key={row._key ?? rowIndex}>
                  {(row.cells ?? []).map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="border border-neutral-200 px-3 py-2 align-top text-neutral-600"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {typeof value?.caption === "string" && value.caption ? (
            <figcaption className="mt-2 text-sm text-neutral-600">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },

    codeBlock: ({ value }) => {
      if (typeof value?.code !== "string" || !value.code) return null;
      const language = typeof value.language === "string" ? value.language : "text";
      const label =
        (typeof value.filename === "string" && value.filename) ||
        LANGUAGE_LABELS[language] ||
        "Code";
      const isTerminal = language === "bash" && !value.filename;

      return (
        <figure className="my-6 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <figcaption className="flex h-10 items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50 pl-3.5 pr-1.5">
            <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-neutral-600">
              {isTerminal ? (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 shrink-0 text-neutral-400" aria-hidden>
                  <path d="m3 4.5 3.5 3.5L3 11.5M8.5 11.5H13" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 shrink-0 text-neutral-400" aria-hidden>
                  <path d="M9 1.75H4.25a1 1 0 0 0-1 1v10.5a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V5.5L9 1.75Z M9 1.75V5.5h3.75" />
                </svg>
              )}
              <span className="truncate">{label}</span>
            </span>
            <CopyButton text={value.code} />
          </figcaption>
          {typeof value.html === "string" ? (
            <div
              className="overflow-x-auto font-mono text-[0.8125rem] leading-6 md:text-sm md:leading-6 [&_code]:font-mono [&_pre]:!bg-transparent [&_pre]:px-4 [&_pre]:py-3.5"
              dangerouslySetInnerHTML={{ __html: value.html }}
            />
          ) : (
            <pre className="overflow-x-auto px-4 py-3.5">
              <code className="font-mono text-[0.8125rem] leading-6 text-neutral-900 md:text-sm md:leading-6">
                {value.code}
              </code>
            </pre>
          )}
        </figure>
      );
    },

    videoEmbed: ({ value }) => {
      const src = typeof value?.url === "string" ? toEmbedUrl(value.url) : null;
      if (!src) return null;

      return (
        <figure className="my-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-200">
            <iframe
              src={src}
              title={typeof value.title === "string" ? value.title : "Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          </div>
          {typeof value.caption === "string" && value.caption ? (
            <figcaption className="mt-2 text-center text-sm text-neutral-600">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },

    pullQuote: ({ value }) => {
      if (typeof value?.quote !== "string" || !value.quote) return null;
      const attribution = [value.attribution, value.role]
        .filter((part): part is string => typeof part === "string" && !!part)
        .join(", ");

      return (
        <figure className="my-8 rounded-xl border border-neutral-200 bg-white px-6 py-6">
          <blockquote className="text-pretty bg-gradient-to-b from-black/60 to-black bg-clip-text text-xl leading-snug text-transparent md:text-2xl">
            &ldquo;{value.quote}&rdquo;
          </blockquote>
          {attribution && (
            <figcaption className="mt-3 text-sm text-neutral-600">
              — {attribution}
            </figcaption>
          )}
        </figure>
      );
    },

    divider: ({ value }) =>
      value?.variant === "dots" ? (
        <div
          aria-hidden
          className="my-10 text-center font-mono text-lg tracking-[0.6em] text-neutral-400"
        >
          •••
        </div>
      ) : (
        <hr className="my-10 border-neutral-200" />
      ),
  },
};

export function PortableTextContent({
  value,
  className,
}: {
  value?: RichTextValue | string | null;
  className?: string;
}) {
  if (value == null) return null;

  // Gracefully handle legacy plain-string content that predates the
  // rich-text (Portable Text) schema, so it never reaches the serializer.
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) return null;
    return <p className={className}>{text}</p>;
  }

  if (!Array.isArray(value) || value.length === 0) return null;

  const content = (
    <PortableText
      value={value as unknown as PortableTextBlock[]}
      components={components}
    />
  );

  return className ? <div className={className}>{content}</div> : content;
}

import { codeToHtml } from "shiki";
import type { RichTextValue } from "@/sanity/lib/portable-text";

const LANGUAGES: Record<string, string> = {
  bash: "bash",
  json: "json",
  javascript: "javascript",
  typescript: "typescript",
  tsx: "tsx",
  html: "html",
  css: "css",
  python: "python",
  sql: "sql",
  diff: "diff",
  markdown: "markdown",
  yaml: "yaml",
};

export async function highlightCodeBlocks(
  body: RichTextValue | undefined,
): Promise<RichTextValue | undefined> {
  if (!Array.isArray(body)) return body;

  return Promise.all(
    body.map(async (block) => {
      if (
        !block ||
        block._type !== "codeBlock" ||
        typeof block.code !== "string"
      ) {
        return block;
      }
      const lang =
        typeof block.language === "string" ? LANGUAGES[block.language] : undefined;
      try {
        const html = await codeToHtml(block.code, {
          lang: lang ?? "text",
          theme: "github-light",
        });
        return { ...block, html };
      } catch {
        return block;
      }
    }),
  );
}

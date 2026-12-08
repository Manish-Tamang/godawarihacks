type Block = { _type?: string; style?: string; children?: unknown };

export function blockText(block: Block): string {
  if (!Array.isArray(block.children)) return "";
  return block.children
    .map((child) =>
      typeof (child as { text?: unknown }).text === "string"
        ? (child as { text: string }).text
        : "",
    )
    .join("");
}

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractHeadings(body: unknown): Array<{ id: string; text: string }> {
  if (!Array.isArray(body)) return [];
  return (body as Block[])
    .filter((block) => block._type === "block" && block.style === "h2")
    .map((block) => {
      const text = blockText(block);
      return { id: headingId(text), text };
    })
    .filter((heading) => heading.text);
}

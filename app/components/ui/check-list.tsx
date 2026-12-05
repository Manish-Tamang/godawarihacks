import type { ReactNode } from "react";

export function CheckList({
  items,
}: {
  items: { _key: string; text: ReactNode }[];
}) {
  return (
    <ul className="space-y-2.5 text-neutral-600">
      {items.map((item) => (
        <li key={item._key} className="flex items-start gap-3">
          <span aria-hidden="true" className="flex h-[1lh] shrink-0 items-center">
            <span className="size-1.5 rounded-full bg-neutral-400" />
          </span>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

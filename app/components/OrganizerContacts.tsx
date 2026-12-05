import { PhoneIcon } from "./icons/ui-icons";
import { ORGANIZER_CONTACTS } from "../data/organizers";

export function OrganizerContacts({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-sm font-medium text-neutral-900">
        Call the organisers
      </p>
      <ul className="mt-3 space-y-2.5">
        {ORGANIZER_CONTACTS.map(({ name, phone }) => (
          <li
            key={phone}
            className="flex items-center gap-2.5 text-sm text-neutral-600"
          >
            <PhoneIcon className="size-4 shrink-0 text-neutral-400" />
            <span className="min-w-0 flex-1">{name}</span>
            <a
              href={`tel:+977${phone}`}
              className="font-medium tabular-nums text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
            >
              {phone}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

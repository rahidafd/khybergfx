import { links } from "@/lib/business";
import { WhatsAppIcon } from "./icons";

// The one primary action. `message` is the pre-filled WhatsApp text.
export function WhatsAppButton({
  label,
  message,
  className = "",
}: {
  label: string;
  message: string;
  className?: string;
}) {
  return (
    <a
      className={`btn btn-primary ${className}`}
      href={links.whatsapp(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      {label}
    </a>
  );
}

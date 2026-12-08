import type { ReactNode } from "react";

const iconClass = "h-[55%] w-[55%]";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true" fill="currentColor">
      <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.2 3 11 4.4 11 6.6v1.9H9v2.8h2V21h3.5v-9.7h2.3l.4-2.8h-2.7Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true" fill="currentColor">
      <path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.9A3.1 3.1 0 1 1 12 8.9a3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 3.5c-2.3 0-2.6 0-3.5.05a5.5 5.5 0 0 0-3.95 3.95C4.5 8.4 4.5 8.7 4.5 11s0 2.6.05 3.5a5.5 5.5 0 0 0 3.95 3.95c.9.05 1.2.05 3.5.05s2.6 0 3.5-.05a5.5 5.5 0 0 0 3.95-3.95c.05-.9.05-1.2.05-3.5s0-2.6-.05-3.5A5.5 5.5 0 0 0 15.5 3.55C14.6 3.5 14.3 3.5 12 3.5Zm0 1.53c2.26 0 2.53 0 3.42.05a3.97 3.97 0 0 1 2.5 2.5c.05.89.05 1.16.05 3.42s0 2.53-.05 3.42a3.97 3.97 0 0 1-2.5 2.5c-.89.05-1.16.05-3.42.05s-2.53 0-3.42-.05a3.97 3.97 0 0 1-2.5-2.5c-.05-.89-.05-1.16-.05-3.42s0-2.53.05-3.42a3.97 3.97 0 0 1 2.5-2.5c.89-.05 1.16-.05 3.42-.05Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true" fill="currentColor">
      <path d="M6.7 9.3H4V20h2.7V9.3ZM5.3 4A1.6 1.6 0 1 0 5.3 7.2 1.6 1.6 0 0 0 5.3 4ZM20 20h-2.7v-5.5c0-1.6-.6-2.6-2-2.6-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20H10.6V9.3h2.6v1.5c.4-.7 1.3-1.8 3.2-1.8 2.3 0 4 1.5 4 4.8V20Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true" fill="currentColor">
      <path d="M12.04 3.5A8.46 8.46 0 0 0 3.6 11.9a8.4 8.4 0 0 0 1.15 4.25L3.5 20.5l4.5-1.18a8.5 8.5 0 0 0 4.04 1.03h.01A8.46 8.46 0 0 0 20.5 11.9 8.46 8.46 0 0 0 12.04 3.5Zm0 15.45a7 7 0 0 1-3.57-.98l-.26-.15-2.67.7.71-2.6-.17-.27a7 7 0 1 1 5.96 3.3Zm3.84-5.25c-.21-.1-1.24-.61-1.43-.68-.19-.07-.33-.1-.47.1-.14.21-.54.68-.66.82-.12.14-.24.16-.45.05-.21-.1-.88-.32-1.68-1.03-.62-.55-1.04-1.23-1.16-1.44-.12-.21-.01-.32.09-.42.09-.09.21-.24.31-.36.1-.12.14-.21.21-.35.07-.14.03-.26-.02-.36-.05-.1-.47-1.13-.64-1.55-.17-.41-.34-.35-.47-.36h-.4c-.14 0-.36.05-.55.26-.19.21-.72.7-.72 1.71s.74 1.98.84 2.12c.1.14 1.45 2.22 3.52 3.11.49.21.88.34 1.18.43.5.16.95.14 1.31.08.4-.06 1.24-.51 1.41-.99.17-.49.17-.9.12-.99-.05-.08-.19-.14-.4-.24Z" />
    </svg>
  );
}

/** Circular brand colors, matching the white-on-circle social style. */
const BRAND: Record<string, string> = {
  Facebook: "bg-[#1877F2] hover:bg-[#166FE5]",
  Instagram: "bg-[#E4405F] hover:bg-[#D73553]",
  LinkedIn: "bg-[#0A66C2] hover:bg-[#095AB0]",
  WhatsApp: "bg-[#25D366] hover:bg-[#1EBE5A]",
};

export function SocialLinks({
  facebookUrl,
  instagramUrl,
  linkedinUrl,
  whatsappNumber,
  tone = "dark",
  compact = false,
  plain = false,
  className = "",
}: {
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  whatsappNumber?: string;
  /** Kept for callers; brand colors are the same on light and dark strips. */
  tone?: "light" | "dark";
  /** Smaller circles for the announcement strip above the header. */
  compact?: boolean;
  /** Small dark glyphs, like the reference footer. */
  plain?: boolean;
  className?: string;
}) {
  void tone;
  const whatsapp = whatsappNumber?.replace(/[^0-9]/g, "");
  const links: { href: string; label: string; icon: ReactNode }[] = [];
  if (facebookUrl) links.push({ href: facebookUrl, label: "Facebook", icon: <FacebookIcon /> });
  if (instagramUrl) links.push({ href: instagramUrl, label: "Instagram", icon: <InstagramIcon /> });
  if (linkedinUrl) links.push({ href: linkedinUrl, label: "LinkedIn", icon: <LinkedInIcon /> });
  if (whatsapp) links.push({ href: `https://wa.me/${whatsapp}`, label: "WhatsApp", icon: <WhatsAppIcon /> });

  if (!links.length) return null;

  const size = plain ? "h-8 w-8" : compact ? "h-7 w-7" : "h-9 w-9";

  return (
    <div className={`flex items-center ${plain ? "gap-1" : compact ? "gap-1.5" : "flex-wrap gap-2.5"} ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          title={link.label}
          className={
            plain
              ? `grid ${size} place-items-center text-[#3a3a3a] transition-colors hover:text-crimson`
              : `grid ${size} place-items-center rounded-full text-white shadow-sm transition-transform hover:scale-105 ${BRAND[link.label]}`
          }
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}

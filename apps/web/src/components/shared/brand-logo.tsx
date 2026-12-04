import Link from "next/link";

export function BrandLogo({
  theme = "light",
  href = "/",
  compact = false,
}: {
  theme?: "light" | "dark";
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7955D9]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7955D9] text-white shadow-xs">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 6.5V13.5C5 16.8137 7.68629 19.5 11 19.5H13C16.3137 19.5 19 16.8137 19 13.5V6.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M9 9.5L11.5 12L16.5 7"
            stroke="#B9A5F5"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact ? (
        <span
          className={`text-lg font-bold tracking-tight ${
            theme === "dark" ? "text-white" : "text-[#111111]"
          }`}
        >
          UDYAM
        </span>
      ) : null}
    </Link>
  );
}

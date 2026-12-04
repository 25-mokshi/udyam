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
      className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7955D9] rounded-lg"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7955D9] text-white shadow-sm">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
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
        <span className="flex flex-col leading-none">
          <span
            className={`text-base font-bold tracking-tight ${
              theme === "dark" ? "text-white" : "text-[#111111]"
            }`}
          >
            UDYAM
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium uppercase tracking-widest ${
              theme === "dark" ? "text-[#B9A5F5]" : "text-[#686873]"
            }`}
          >
            SDG 08 · Proof of Work
          </span>
        </span>
      ) : null}
    </Link>
  );
}

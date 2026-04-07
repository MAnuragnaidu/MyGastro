export default function Logo({ className = "", size = "md" }) {
  const sizes = {
    sm: { box: "h-9 w-9", text: "text-[1.05rem]" },
    md: { box: "h-10 w-10", text: "text-xl" },
    lg: { box: "h-12 w-12", text: "text-2xl" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <span className={`inline-flex items-center gap-3 font-display font-bold tracking-tight ${className}`}>
      <span
        className={`${s.box} flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 text-white shadow-soft ring-1 ring-brand-600/15`}
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="h-[58%] w-[58%]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 4v24M8 12h16M8 20h10"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 8c2.5 2.2 4 5.4 4 9a10 10 0 01-20 0c0-3.6 1.5-6.8 4-9"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.92"
          />
        </svg>
      </span>
      <span className={s.text}>
        my<span className="text-brand-600">gastro</span>
      </span>
    </span>
  );
}

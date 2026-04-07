export default function Card({
  children,
  className = "",
  padding = "p-6 sm:p-7",
  hover = false,
  as: Component = "div",
}) {
  return (
    <Component
      className={[
        "rounded-2xl border border-slate-200/90 bg-white shadow-card",
        hover &&
          "transition-all duration-300 hover:border-brand-200/80 hover:shadow-float hover:-translate-y-1",
        padding,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Component>
  );
}

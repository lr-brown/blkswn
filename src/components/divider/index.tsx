import "./style.css";

export const Divider = ({ className }: { className?: string }) => (
  <div
    className={["horizontal-divider", className].filter(Boolean).join(" ")}
    aria-hidden="true"
  />
);

import "./style.css";
import { ICONS, Icon } from "../../icons";

export const IconButton = ({
  icon,
  href,
  size = "20px",
  onClick,
  label,
}: {
  icon: ICONS;
  size?: string;
  onClick?: () => void;
  href?: string;
  label: string;
}) => {
  return href ? (
    <a
      className="icon-button"
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon icon={icon} size={size} />
    </a>
  ) : (
    <button
      type="button"
      className="icon-button"
      aria-label={label}
      onClick={onClick}
    >
      <Icon icon={icon} size={size} />
    </button>
  );
};

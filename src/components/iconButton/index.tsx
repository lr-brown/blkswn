import "./style.css";
import { ICONS, Icon } from "../../icons";
import { Flex } from "../flex";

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
      <Flex as="span" className="icon" aria-hidden="true">
        <Icon icon={icon} size={size} />
      </Flex>
    </a>
  ) : (
    <button
      type="button"
      className="icon-button"
      aria-label={label}
      onClick={onClick}
    >
      <Flex as="span" className="icon" aria-hidden="true">
        <Icon icon={icon} size={size} />
      </Flex>
    </button>
  );
};

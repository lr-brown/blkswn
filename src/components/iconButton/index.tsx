import { ICONS, getIcon } from "../../icons";
import { Flex } from "../flex";

export const IconButton = ({
  icon,
  href,
  label,
}: {
  icon: ICONS;
  href: string;
  label: string;
}) => {
  return (
    <li>
      <a
        style={{ fill: "var(--offWhite)" }}
        href={href}
        aria-label={label}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Flex as="span" className="icon" aria-hidden="true">
          {getIcon(icon, "20px")}
        </Flex>
      </a>
    </li>
  );
};

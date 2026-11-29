import { ICONS, getIcon } from "../../icons";
import "./style.css";

export const InfoChip = ({ icon, text }: { icon: ICONS; text: string }) => {
  return (
    <li className="home-chip text-label">
      <span className="icon" aria-hidden="true">
        {getIcon(icon, "12px")}
      </span>
      <span className="home-chip-text">{text}</span>
    </li>
  );
};

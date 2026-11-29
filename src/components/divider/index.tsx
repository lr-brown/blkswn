import "./style.css";
import { CSSProperties } from "react";

export const Divider = ({ style }: { style?: CSSProperties }) => (
  <div className="horizontal-divider" aria-hidden="true" style={style} />
);

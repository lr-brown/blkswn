import "./style.css";
import { AnchorHTMLAttributes, CSSProperties, ReactNode } from "react";

export const Button = ({
  href,
  children,
  style,
  ...rest
}: {
  href?: string;
  children: ReactNode;
  style?: CSSProperties;
} & AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className="button" href={href} style={style} {...rest}>
    {children}
  </a>
);

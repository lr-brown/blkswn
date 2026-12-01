import "./style.css";
import { HTMLAttributes, ReactNode } from "react";

export const Button = ({
  href,
  children,
  className,
  onClick,
  ...rest
}: {
  href?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>) => {
  const classes = ["button", className].filter(Boolean).join(" ");
  return href ? (
    <a className={classes} href={href} {...rest}>
      {children}
    </a>
  ) : (
    <button type="button" className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
};

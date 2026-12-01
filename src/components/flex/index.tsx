import "./style.css";

type Align = "start" | "center" | "end" | "stretch" | "baseline";
type Justify = "start" | "center" | "end" | "between" | "around" | "evenly";

type FlexProps = Omit<React.HTMLAttributes<HTMLElement>, "style"> & {
  /** Element to render, e.g. "ul", "section", "nav". Defaults to "div". */
  as?: React.ElementType;
  /** Number is treated as px; strings are passed through (e.g. "1rem"). */
  gap?: number | string;
  align?: Align;
  justify?: Justify;
  wrap?: boolean;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
};

const ALIGN: Record<Align, string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
};

const JUSTIFY: Record<Justify, string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
};

export const Flex = ({
  as: Tag = "div",
  direction,
  gap,
  align,
  justify,
  wrap,
  className,
  style,
  ...rest
}: FlexProps & { direction?: "row" | "column" }) => {
  const vars: Record<string, string> = {};
  if (gap !== undefined)
    vars["--flex-gap"] = typeof gap === "number" ? `${gap}px` : gap;
  if (align) vars["--flex-align"] = ALIGN[align];
  if (justify) vars["--flex-justify"] = JUSTIFY[justify];
  if (wrap) vars["--flex-wrap"] = "wrap";

  return (
    <Tag
      {...rest}
      className={["flex", direction === "column" ? "column" : "", className]
        .filter(Boolean)
        .join(" ")}
      style={{ ...vars, ...style } as React.CSSProperties}
    />
  );
};

export const Row = (props: FlexProps) => <Flex {...props} direction="row" />;
export const Column = (props: FlexProps) => (
  <Flex {...props} direction="column" />
);

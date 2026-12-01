import "./style.css";

type SegmentedControlProps = {
  segments: string[];
  /** Accessible names, one per segment (the visible text may be an emoji). */
  labels: string[];
  /** Accessible name for the whole control. */
  label: string;
  /** Fractional index (e.g. 0.5 is halfway between segment 0 and 1). */
  progress: number;
  onSelect: (index: number) => void;
};

const SegmentedControl = ({
  segments,
  labels,
  label,
  progress,
  onSelect,
}: SegmentedControlProps) => {
  const active = Math.round(progress);
  return (
    <div
      className="segmented"
      role="group"
      aria-label={label}
      style={
        {
          "--segments": segments.length,
          "--progress": progress,
        } as React.CSSProperties
      }
    >
      <span className="segmented-thumb" aria-hidden />
      {segments.map((text, i) => (
        <button
          key={text}
          type="button"
          aria-label={labels[i]}
          aria-pressed={i === active}
          className={`segmented-option${i === active ? " active" : ""}`}
          onClick={() => onSelect(i)}
        >
          <span aria-hidden="true">{text}</span>
        </button>
      ))}
    </div>
  );
};

export default SegmentedControl;

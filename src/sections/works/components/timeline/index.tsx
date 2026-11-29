import { Column } from "../../../../components/flex";
import "./style.css";
import { Fragment } from "react";
import type { PortfolioEntry, WorkSelection } from "../..";

const TimeLineNode = ({
  item,
  isActive,
  isExpanded,
  isSubItem,
  index,
  onSelect,
}: {
  item: PortfolioEntry;
  isActive: boolean;
  /** Only set on employer nodes: whether their sub-items are showing. */
  isExpanded?: boolean;
  isSubItem?: boolean;
  /** Position within the sub-list, used to stagger the reveal. */
  index?: number;
  onSelect: () => void;
}) => (
  <li
    className={`timeline-item ${isSubItem ? "sub-item" : ""}`}
    style={
      index !== undefined
        ? ({ "--i": index } as React.CSSProperties)
        : undefined
    }
  >
    <button
      type="button"
      className="timeline-button"
      aria-current={isActive ? "true" : undefined}
      aria-expanded={isExpanded}
      onClick={onSelect}
    >
      <span className="dot-wrapper" aria-hidden="true">
        <span
          className={`timeline-dot ${isActive ? "active" : ""} ${item.kind === "employer" ? "employment-node" : ""}`}
        />
      </span>
      <Column as="span" className="node-text">
        <span className="node-period text-caption">{item.period}</span>
        <span className="node-title text-title">
          {item.kind === "project" ? item.projectTitle : item.companyName}
        </span>
      </Column>
    </button>
  </li>
);

export const TimeLine = ({
  items,
  selection,
  onSelect,
}: {
  items: PortfolioEntry[];
  selection: WorkSelection;
  onSelect: (selection: WorkSelection) => void;
}) => {
  return (
    <Column className="timeline">
      <div className="line" aria-hidden="true" />
      <Column as="ol" className="timeline-nodes" aria-label="Work history">
        {items.map((item, workIndex) => {
          const isSelectedEntry = selection.workIndex === workIndex;
          const isEmployer = item.kind === "employer";
          return (
            <Fragment key={workIndex}>
              <TimeLineNode
                item={item}
                // An employer stays highlighted while any of its projects is selected.
                isActive={
                  isSelectedEntry &&
                  (isEmployer || selection.subIndex === undefined)
                }
                isExpanded={isEmployer ? isSelectedEntry : undefined}
                onSelect={() => onSelect({ workIndex, subIndex: undefined })}
              />
              {isEmployer ? (
                <li
                  className={`timeline-subgroup ${isSelectedEntry ? "open" : ""}`}
                  // Keeps collapsed buttons out of the tab order and a11y tree.
                  inert={!isSelectedEntry}
                >
                  <ol className="timeline-subnodes">
                    {item.projects.map((subItem, subIndex) => (
                      <TimeLineNode
                        key={`${workIndex}-${subIndex}`}
                        item={subItem}
                        isSubItem
                        index={subIndex}
                        isActive={
                          isSelectedEntry && selection.subIndex === subIndex
                        }
                        onSelect={() => onSelect({ workIndex, subIndex })}
                      />
                    ))}
                  </ol>
                </li>
              ) : null}
            </Fragment>
          );
        })}
      </Column>
    </Column>
  );
};

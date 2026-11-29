import { Column } from "../../../../components/flex";
import "./style.css";
import { Fragment } from "react";
import type { PortfolioEntry, WorkSelection } from "../..";

const TimeLineNode = ({
  item,
  isActive,
  isExpanded,
  isSubItem,
  onSelect,
}: {
  item: PortfolioEntry;
  isActive: boolean;
  /** Only set on employer nodes: whether their sub-items are showing. */
  isExpanded?: boolean;
  isSubItem?: boolean;
  onSelect: () => void;
}) => (
  <li className={`timeline-item ${isSubItem ? "sub-item" : ""}`}>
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
        <span className="node-period">{item.period}</span>
        <span className="node-title">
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
      <Column
        as="ol"
        justify="between"
        className="timeline-nodes"
        aria-label="Work history"
      >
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
                onSelect={() =>
                  onSelect({ workIndex, subIndex: isEmployer ? 0 : undefined })
                }
              />
              {isEmployer && isSelectedEntry
                ? item.projects.map((subItem, subIndex) => (
                    <TimeLineNode
                      key={`${workIndex}-${subIndex}`}
                      item={subItem}
                      isSubItem
                      isActive={(selection.subIndex ?? 0) === subIndex}
                      onSelect={() => onSelect({ workIndex, subIndex })}
                    />
                  ))
                : null}
            </Fragment>
          );
        })}
      </Column>
    </Column>
  );
};

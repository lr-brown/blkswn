import { Column } from "../../../../components/flex";
import "./style.css";
import { Fragment, useEffect, useState } from "react";
import type { PortfolioEntry, PortfolioProject, WorkSelection } from "../..";
import { selectionToHash } from "../../selection";
import Description from "../description";
import { useMediaQuery } from "../../../../useMediaQuery";
import Gallery from "../gallery";

/**
 * Mobile detail that expands and collapses inline. It stays mounted until the
 * collapse transition ends so the height can animate both ways.
 */
const MobileDetail = ({
  item,
  open,
}: {
  item: PortfolioProject;
  open: boolean;
}) => {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(open);

  useEffect(() => {
    if (!open) {
      setShown(false);
      return;
    }
    setMounted(true);
    // Wait a frame so the collapsed state paints before expanding.
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setShown(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [open]);

  if (!mounted) return null;
  return (
    <div
      className={`mobile-detail ${shown ? "open" : ""}`}
      inert={!open}
      onTransitionEnd={(e) => {
        if (
          !open &&
          e.target === e.currentTarget &&
          e.propertyName === "grid-template-rows"
        ) {
          setMounted(false);
        }
      }}
    >
      <div className="mobile-detail-inner">
        <Column
          style={{ marginLeft: 40, marginTop: "var(--space-2)" }}
          className="works-detail"
        >
          <Gallery
            projectType={item.projectType}
            media={item.galleryMedia.filter(
              (mediaItem) => !mediaItem.desktopOnly,
            )}
          />
          <Description {...item} />
        </Column>
      </div>
    </div>
  );
};

const TimeLineNode = ({
  item,
  isActive,
  isExpanded,
  isSubItem,
  index,
  href,
  onSelect,
  isNotDesktop,
}: {
  item: PortfolioEntry;
  isActive: boolean;
  /** Only set on employer nodes: whether their sub-items are showing. */
  isExpanded?: boolean;
  isSubItem?: boolean;
  /** Position within the sub-list, used to stagger the reveal. */
  index?: number;
  /** Shareable link to this node. */
  href: string;
  onSelect: () => void;
  isNotDesktop: boolean;
}) => (
  <li
    className={`timeline-item ${isSubItem ? "sub-item" : ""}`}
    style={
      index !== undefined
        ? ({ "--i": index } as React.CSSProperties)
        : undefined
    }
  >
    <a
      href={href}
      className="timeline-button"
      aria-current={isActive ? "true" : undefined}
      aria-expanded={isExpanded}
      onClick={(e) => {
        // Let modified clicks (new tab, copy link, etc.) behave like links.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
          return;
        e.preventDefault();
        onSelect();
      }}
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
    </a>
    {item.kind === "project" && isNotDesktop ? (
      <MobileDetail item={item} open={isActive} />
    ) : null}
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
  const isNotDesktop = useMediaQuery("(max-width: 1023px)");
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
                isNotDesktop={isNotDesktop}
                item={item}
                href={selectionToHash(
                  items,
                  isEmployer ? { workIndex, subIndex: 0 } : { workIndex },
                )}
                // An employer stays highlighted while any of its projects is selected.
                isActive={
                  isSelectedEntry &&
                  (isEmployer || selection.subIndex === undefined)
                }
                isExpanded={isEmployer ? isSelectedEntry : undefined}
                onSelect={() =>
                  isEmployer
                    ? onSelect({ workIndex, subIndex: 0 })
                    : onSelect({ workIndex })
                }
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
                        isNotDesktop={isNotDesktop}
                        key={`${workIndex}-${subIndex}`}
                        item={subItem}
                        isSubItem
                        index={subIndex}
                        href={selectionToHash(items, { workIndex, subIndex })}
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

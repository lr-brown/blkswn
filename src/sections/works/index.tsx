import "./style.css";
import Description from "./components/description";
import { Column, Row } from "../../components/flex";
import { TimeLine } from "./components/timeline";
import Gallery from "./components/gallery";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ICONS } from "../../icons";
import { WORKS } from "../../assets";
import { hashToSelection, selectionToHash } from "./selection";
import { useMediaQuery } from "../../useMediaQuery";

export type GalleryMedia = { type: "image" | "video"; src: string };

/** What you have today, with a few additions the mockups need. */
export type PortfolioProject = {
  kind: "project";
  projectTitle: string;
  period: string;
  /** One line, no wrapping: what the product does, who uses it and what you owned. */
  excerpt?: string;
  description?: string;
  actionItems?: string[];
  techStack?: { label: string; icon: ICONS }[];
  link?: { label: string; href: string };
  galleryMedia: GalleryMedia[];
  projectType: "mobile" | "desktop";
};

export type EmployerChapter = {
  kind: "employer";
  companyName: string;
  period: string;
  role: string;
  logo: ICONS;
  description?: string;
  projects: PortfolioProject[];
};

export type PortfolioEntry = PortfolioProject | EmployerChapter;

/**
 * Which timeline node is selected: a top-level entry (`workIndex`) and, when
 * that entry is an employer, optionally one of its nested projects (`subIndex`).
 */
export type WorkSelection = { workIndex: number; subIndex?: number };

/** Resolves a selection to the project it points at (an employer's first project when none is chosen). */
const resolveSelection = (
  entries: PortfolioEntry[],
  { workIndex, subIndex }: WorkSelection,
): PortfolioProject => {
  const entry = entries[workIndex];
  return entry.kind === "employer" ? entry.projects[subIndex ?? 0] : entry;
};

const WorksView = () => {
  const isNotDesktop = useMediaQuery("(max-width: 1023px)");
  const [selection, setSelection] = useState<WorkSelection>(
    () =>
      hashToSelection(WORKS, window.location.hash) ?? {
        workIndex: 0,
        subIndex: 0,
      },
  );

  // Opening a shared link: the browser can't find an element for
  // "#works/...", so scroll to the section ourselves.
  useEffect(() => {
    if (hashToSelection(WORKS, window.location.hash)) {
      document.getElementById("works")?.scrollIntoView();
    }
  }, []);

  // Back/Forward or a hash edited by hand.
  useEffect(() => {
    const onHashChange = () => {
      const next = hashToSelection(WORKS, window.location.hash);
      if (next) setSelection(next);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // replaceState keeps Back from stepping through every click, and doesn't
  // fire hashchange, so it can't loop.
  const handleSelect = useCallback((next: WorkSelection) => {
    setSelection(next);
    window.history.replaceState(null, "", selectionToHash(WORKS, next));
  }, []);
  const activeProject = useMemo(
    () => resolveSelection(WORKS, selection),
    [selection],
  );

  return (
    <Row
      as="section"
      align="center"
      id="works"
      gap={32}
      aria-labelledby="works-heading"
    >
      <h2 className="sr-only" id="works-heading">
        My work
      </h2>
      <TimeLine items={WORKS} selection={selection} onSelect={handleSelect} />
      {!isNotDesktop ? (
        <Column
          className="works-detail"
          justify="center"
          key={activeProject.projectTitle}
        >
          <Gallery
            projectType={activeProject.projectType}
            media={activeProject.galleryMedia}
          />
          <Description {...activeProject} />
        </Column>
      ) : null}
    </Row>
  );
};

export default WorksView;

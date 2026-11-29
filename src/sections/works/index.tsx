import "./style.css";
import Description from "./components/description";
import { Column, Row } from "../../components/flex";
import { TimeLine } from "./components/timeline";
import Gallery from "./components/gallery";
import { useMemo, useState } from "react";
import { ICONS } from "../../icons";
import { WORKS } from "../../assets";
import { Company } from "./components/company";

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
  galleryImages: string[];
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
): PortfolioEntry => {
  const entry = entries[workIndex];
  return subIndex !== undefined && entry.kind === "employer"
    ? entry.projects[subIndex]
    : entry;
};

const WorksView = () => {
  const [selection, setSelection] = useState<WorkSelection>({ workIndex: 0 });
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
      style={{ boxSizing: "border-box" }}
    >
      <h2 className="sr-only" id="works-heading">
        My work
      </h2>
      <TimeLine
        items={WORKS}
        selection={selection}
        onSelect={(blah) => {
          console.log(blah);
          setSelection(blah);
        }}
      />
      <Column
        style={{
          minWidth: "0px",
          minHeight: "0px",
          flex: 1,
          alignSelf: "stretch",
        }}
      >
        {activeProject?.kind === "project" ? (
          <>
            <Gallery
              projectType={activeProject.projectType}
              photos={activeProject.galleryImages}
            />
            <Description {...activeProject} />
          </>
        ) : (
          <>
            <Company
              {...activeProject}
              parentIndex={selection.workIndex}
              onSelect={setSelection}
            />
          </>
        )}
      </Column>
    </Row>
  );
};

export default WorksView;

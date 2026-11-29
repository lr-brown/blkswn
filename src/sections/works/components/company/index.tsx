import { EmployerChapter, WorkSelection } from "../..";
import { Button } from "../../../../components/button";
import { Divider } from "../../../../components/divider";
import { Column, Flex, Row } from "../../../../components/flex";
import { getIcon } from "../../../../icons";
import "./style.css";

export const Company = ({
  companyName,
  role,
  logo,
  description,
  projects,
  parentIndex,
  period,
  onSelect,
}: EmployerChapter & {
  parentIndex: number;
  onSelect: (selection: WorkSelection) => void;
}) => {
  return (
    <Column gap={12} style={{ flex: 1, minHeight: 0 }}>
      <Row gap={24} align="center">
        <Flex className="icon-wrapper" align="center" justify="center">
          {getIcon(logo, "40px")}
        </Flex>
        <Column>
          <span
            className="text-label"
            style={{ color: "var(--secondaryAccentColor)" }}
          >
            {role}
          </span>
          <h3 className="text-heading">{companyName}</h3>
        </Column>
      </Row>
      <p>{description}</p>
      <Divider />
      <Column
        className="project-list"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
        }}
      >
        {projects.map((project, subIndex) => (
          <>
            <Row align="center" gap={24}>
              {project.galleryImages[0] ? (
                <img
                  className="project-thumbnail"
                  src={project.galleryImages[0]}
                  alt=""
                />
              ) : (
                <div className="project-thumbnail" aria-hidden="true" />
              )}
              <Column style={{ flex: 1, minWidth: 0 }}>
                <h4 className="text-title">{project.projectTitle}</h4>
                {project.excerpt && (
                  <p className="project-excerpt">{project.excerpt}</p>
                )}
              </Column>

              <Button
                onClick={() => onSelect({ subIndex, workIndex: parentIndex })}
              >
                Open Project
              </Button>
            </Row>
            <Divider style={{ margin: "var(--space-6) 0" }} />
          </>
        ))}
      </Column>
    </Column>
  );
};

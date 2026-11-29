import "./styles.css";
import { Column, Row } from "../../../../components/flex";
import { InfoChip } from "../../../../components/infoChip";
import { PortfolioProject } from "../..";

const Description = ({
  projectTitle,
  description,
  actionItems,
  techStack,
  link,
}: PortfolioProject) => (
  <Row className="work-description" gap={12} style={{ marginTop: "24px" }}>
    <Column gap={24} style={{ flex: 1 }}>
      <h3>{projectTitle}</h3>
      <p>{description}</p>
      <Row gap={8} wrap style={{ marginTop: "auto" }}>
        {techStack?.map(({ label, icon }) => (
          <InfoChip text={label} icon={icon} />
        ))}{" "}
      </Row>
    </Column>
    <Column style={{ flex: 1, margin: 0 }}>
      <Column as={"ul"}>
        {actionItems?.map((text) => (
          <>
            <div className="horizontal-divider" aria-hidden="true" />
            <li>{text}</li>
          </>
        ))}
      </Column>
      <div
        className="horizontal-divider"
        aria-hidden="true"
        style={{ marginBottom: 16 }}
      />
      {link && (
        <a href={link.href} style={{ marginTop: "auto" }}>
          {link?.label}
        </a>
      )}
    </Column>
  </Row>
);

export default Description;

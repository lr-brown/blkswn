import "./styles.css";
import { Column, Row } from "../../../../components/flex";
import { Button } from "../../../../components/button";
import { Divider } from "../../../../components/divider";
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
    <Column gap={8} style={{ flex: 1 }}>
      <h3 className="text-heading">{projectTitle}</h3>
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
            <Divider />
            <li>{text}</li>
          </>
        ))}
      </Column>
      <Divider style={{ marginBottom: 16 }} />
      {link && (
        <Button href={link.href} style={{ marginTop: "auto" }}>
          {link.label}
        </Button>
      )}
    </Column>
  </Row>
);

export default Description;

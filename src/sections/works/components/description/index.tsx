import "./styles.css";
import { Column, Row } from "../../../../components/flex";
import { Button } from "../../../../components/button";
import { InfoChip } from "../../../../components/infoChip";
import { PortfolioProject } from "../..";

const Description = ({
  projectTitle,
  description,
  actionItems,
  techStack,
  link,
}: PortfolioProject) => (
  <>
    <Row
      className="work-description"
      justify="between"
      align="center"
      gap={12}
      wrap
    >
      <Column gap={8} className="work-column">
        <h3 className="text-heading">{projectTitle}</h3>
        <p>{description}</p>
        <Row
          as="ul"
          gap={8}
          wrap
          className="work-tech-stack"
          aria-label="Tech stack"
        >
          {techStack?.map(({ label, icon }) => (
            <InfoChip key={label} text={label} icon={icon} />
          ))}
        </Row>
      </Column>
      <Column className="work-column work-column-actions">
        <Column as="ul" className="work-actions-list">
          {actionItems?.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </Column>
      </Column>
    </Row>
    {link && (
      <Button href={link.href} className="work-link">
        {link.label}
      </Button>
    )}
  </>
);

export default Description;

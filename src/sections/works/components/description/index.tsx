import "./styles.css";
import { Column, Row } from "../../../../components/flex";
import { Button } from "../../../../components/button";
import { PortfolioProject } from "../..";

const Description = ({
  projectTitle,
  actionItems,
  link,
  excerpt,
}: PortfolioProject) => (
  <>
    <Row
      className="work-description"
      justify="between"
      align="center"
      gap={12}
      wrap
    >
      <Column gap={4} className="work-column">
        <h3 className="text-heading">{projectTitle}</h3>
        <p>{excerpt}</p>
        {link && (
          <Button href={link.href} className="work-link">
            {link.label}
          </Button>
        )}
      </Column>
      <Column className="work-column work-column-actions">
        <Column as="ul" className="work-actions-list">
          {actionItems?.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </Column>
      </Column>
    </Row>
  </>
);

export default Description;

import "./style.css";
import { EXPERIENCE } from "../../assets";
import { Divider } from "../../components/divider";
import { Column, Row } from "../../components/flex";

const BackgroundView = () => {
  return (
    <Row
      gap={64}
      as="section"
      align="center"
      id="experience"
      className="background"
      aria-labelledby="background-heading"
    >
      <h2 className="text-display" id="background-heading">
        Background
      </h2>
      <Column className="background-content">
        <h3 className="background-heading">Experience</h3>
        <Divider />
        <ul className="background-jobs">
          {EXPERIENCE.map((job) => (
            <li key={`${job.company}-${job.period}`}>
              <Row
                gap={"var(--space-6)"}
                align="center"
                className="background-job"
              >
                <span className="background-period">{job.period}</span>
                <Column>
                  <span className="text-title">{job.company}</span>
                  <span className="text-title">{job.role}</span>
                </Column>
              </Row>
              <Divider />
            </li>
          ))}
        </ul>
        <h3 className="background-heading background-education">Education</h3>
        <span className="text-heading">Wesleyan University</span>
        <span>
          BA in Computer Science <br /> Minor in Integrated Design and
          Engineering
        </span>
      </Column>
    </Row>
  );
};

export default BackgroundView;

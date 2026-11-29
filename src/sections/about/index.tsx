import "./style.css";
import { ICONS } from "../../icons";
import { Row } from "../../components/flex";
import { InfoChip } from "../../components/infoChip";
import { IconButton } from "../../components/iconButton";

const OutlinedImage = () => (
  <>
    <svg className="svg-defs" aria-hidden="true" focusable="false">
      <filter
        id="portrait-outline"
        x="-20%"
        y="-20%"
        width="140%"
        height="140%"
        colorInterpolationFilters="sRGB"
      >
        {/* outer ring: 13px accent (6px inner + 7px accent) */}
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="20"
          result="outerShape"
        />
        <feFlood style={{ floodColor: "var(--accentColor)" }} />
        <feComposite in2="outerShape" operator="in" result="outerRing" />
        {/* inner ring: 6px off-white */}
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="8"
          result="innerShape"
        />
        <feFlood style={{ floodColor: "var(--offWhite)" }} />
        <feComposite in2="innerShape" operator="in" result="innerRing" />
        <feMerge>
          <feMergeNode in="outerRing" />
          <feMergeNode in="innerRing" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </svg>
    <div className="home-portrait">
      <img
        className="home-picture"
        src="/images/logan.png"
        alt="Portrait of Logan Brown with his dog, Shea, peeking out of a backpack"
      />
      <span className="speech-bubble" aria-hidden="true">
        I'm Shea!
      </span>
    </div>
  </>
);

const AboutView = () => {
  return (
    <Row
      as="section"
      align="center"
      justify="center"
      gap={64}
      className="home"
      id="about"
      aria-labelledby="home-headline"
    >
      <OutlinedImage />
      <div className="home-text text-lead">
        <Row
          as="ul"
          align="center"
          wrap
          gap={12}
          className="home-chips-row-header"
          aria-label="Location and links"
        >
          <InfoChip icon={ICONS.LOCATION_PIN} text="Washington, DC" />
          <IconButton
            icon={ICONS.GITHUB}
            href="https://github.com/lr-brown"
            label="GitHub (opens in a new tab)"
          />
          <IconButton
            icon={ICONS.LINKEDIN}
            href="https://www.linkedin.com/in/lrbrown-1/"
            label="LinkedIn (opens in a new tab)"
          />
          <IconButton
            icon={ICONS.CV}
            href="https://www.linkedin.com/in/lrbrown-1/"
            label="LinkedIn (opens in a new tab)"
          />
        </Row>
        <h2 className="home-headline text-display" id="home-headline">
          Hi! I'm Logan, a Software Engineer
        </h2>
        <p className="home-description">
          Based in the DMV area. I have professional experience in Frontend
          Product Engineering but skills and interest in Full-stack and Video
          Game development.
        </p>
      </div>
    </Row>
  );
};

export default AboutView;

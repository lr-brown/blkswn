import "./style.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { Column, Row } from "../../components/flex";
import IntroView from "../intro";
import BackgroundView from "../background";
import SegmentedControl from "./components/segementedSections";
import MusicView from "../music";

const SEGMENTS = ["👋🏿", "👷🏿", "🎶"];
const SEGMENT_LABELS = ["Intro", "Background", "Music"];

const AboutView = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || !el.clientWidth) return;
    const max = SEGMENTS.length - 1;
    setProgress(Math.min(max, Math.max(0, el.scrollLeft / el.clientWidth)));
  }, []);

  // Panels scrolled out of view shouldn't be tabbable or read by screen readers.
  const active = Math.round(progress);
  useEffect(() => {
    Array.from(scrollerRef.current?.children ?? []).forEach((panel, i) => {
      (panel as HTMLElement).inert = i !== active;
    });
  }, [active]);

  const handleSelect = (index: number) => {
    const el = scrollerRef.current;
    el?.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  return (
    <Column as="section" id="about" align="center" className="about">
      <Row
        as="div"
        className="scroller"
        ref={scrollerRef as React.Ref<HTMLElement>}
        onScroll={handleScroll}
      >
        <IntroView />
        <BackgroundView />
        <MusicView />
      </Row>
      <SegmentedControl
        segments={SEGMENTS}
        labels={SEGMENT_LABELS}
        label="About sections"
        progress={progress}
        onSelect={handleSelect}
      />
    </Column>
  );
};

export default AboutView;

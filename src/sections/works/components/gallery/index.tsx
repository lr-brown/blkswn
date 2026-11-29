import { useCallback, useState } from "react";
import "./style.css";
import { Row } from "../../../../components/flex";

const CrossFadeImagePreview = ({
  photos,
  selectedIndex,
}: {
  photos: string[];
  selectedIndex: number;
}) => {
  // The layer underneath, visible while the new one fades in.
  const [underlayIndex, setUnderlayIndex] = useState(selectedIndex);

  return (
    <div className="main-image">
      <img
        className="main-image-layer"
        src={photos[underlayIndex]}
        alt=""
        aria-hidden="true"
      />
      <img
        key={selectedIndex}
        className="main-image-layer fade-in"
        src={photos[selectedIndex]}
        alt={`Project screenshot ${selectedIndex + 1} of ${photos.length}`}
        onAnimationEnd={() => setUnderlayIndex(selectedIndex)}
      />
    </div>
  );
};

const Gallery = ({
  projectType,
  photos,
}: {
  projectType: "mobile" | "desktop";
  photos: string[];
}) => {
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);

  const handleChangeMainImage = useCallback((index: number) => {
    setSelectedMediaIndex(index);
  }, []);

  return (
    <div className="gallery">
      {projectType === "desktop" && (
        <CrossFadeImagePreview
          photos={photos}
          selectedIndex={selectedMediaIndex}
        />
      )}
      <Row
        align="center"
        gap={24}
        className={`gallery-row ${projectType === "mobile" ? "portrait" : ""}`}
      >
        {photos.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Show screenshot ${index + 1} of ${photos.length}`}
            role="button"
            tabIndex={0}
            aria-pressed={index === selectedMediaIndex}
            onClick={() => handleChangeMainImage(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleChangeMainImage(index);
              }
            }}
            className="child"
          />
        ))}
      </Row>
    </div>
  );
};

export default Gallery;

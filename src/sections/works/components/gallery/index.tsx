import { useCallback, useState } from "react";
import "./style.css";
import { Row } from "../../../../components/flex";
import { GalleryMedia } from "../..";

/** Hosted players (e.g. Cloudinary) are pages, not files, so they need an iframe. */
const isEmbed = (src: string) => /^https?:\/\/player\./.test(src);

const MediaLayer = ({
  media,
  className,
  alt,
  hidden,
  onAnimationEnd,
}: {
  media: GalleryMedia;
  className: string;
  alt: string;
  hidden?: boolean;
  onAnimationEnd?: () => void;
}) =>
  media.type === "video" && isEmbed(media.src) ? (
    <iframe
      className={className}
      src={media.src}
      title={hidden ? undefined : alt}
      aria-hidden={hidden}
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      onAnimationEnd={onAnimationEnd}
    />
  ) : media.type === "video" ? (
    <video
      className={`${className} main-video`}
      src={media.src}
      aria-label={hidden ? undefined : alt}
      aria-hidden={hidden}
      preload="metadata"
      autoPlay
      loop
      muted
      playsInline
      onAnimationEnd={onAnimationEnd}
    />
  ) : (
    <img
      className={className}
      src={media.src}
      alt={hidden ? "" : alt}
      aria-hidden={hidden}
      onAnimationEnd={onAnimationEnd}
    />
  );

const CrossFadeImagePreview = ({
  media,
  selectedIndex,
}: {
  media: GalleryMedia[];
  selectedIndex: number;
}) => {
  // The layer underneath, visible while the new one fades in.
  const [underlayIndex, setUnderlayIndex] = useState(selectedIndex);

  return (
    <div className="main-image">
      <MediaLayer
        media={media[underlayIndex] ?? media[selectedIndex]}
        className="main-image-layer"
        alt=""
        hidden
      />
      <MediaLayer
        key={selectedIndex}
        media={media[selectedIndex]}
        className="main-image-layer fade-in"
        alt={`Project media ${selectedIndex + 1} of ${media.length}`}
        onAnimationEnd={() => setUnderlayIndex(selectedIndex)}
      />
    </div>
  );
};

const Thumb = ({
  item,
  index,
  total,
}: {
  item: GalleryMedia;
  index: number;
  total: number;
}) =>
  item.type === "video" && isEmbed(item.src) ? (
    <div
      className="child embed-thumb"
      aria-label={`Video ${index + 1} of ${total}`}
    >
      ▶
    </div>
  ) : item.type === "video" ? (
    <video
      className="child"
      src={item.src}
      aria-label={`Video ${index + 1} of ${total}`}
      preload="metadata"
      autoPlay
      loop
      muted
      playsInline
    />
  ) : (
    <img
      className="child"
      src={item.src}
      alt={`Screenshot ${index + 1} of ${total}`}
    />
  );

const Gallery = ({
  projectType,
  media,
}: {
  projectType: "mobile" | "desktop";
  media: GalleryMedia[];
}) => {
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  // Stale after switching to a project with fewer items.
  const safeIndex = Math.min(selectedMediaIndex, Math.max(media.length - 1, 0));

  const handleChangeMainImage = useCallback((index: number) => {
    setSelectedMediaIndex(index);
  }, []);

  return (
    <div className="gallery">
      {projectType === "desktop" && media.length > 0 && (
        <CrossFadeImagePreview media={media} selectedIndex={safeIndex} />
      )}
      {media.length > 1 ? (
        <Row
          align="center"
          gap={24}
          className={`gallery-row ${projectType === "mobile" ? "portrait" : ""}`}
        >
          {media.map((item, index) =>
            projectType === "desktop" ? (
              <button
                key={item.src}
                type="button"
                className="thumb"
                aria-pressed={index === safeIndex}
                onClick={() => handleChangeMainImage(index)}
              >
                <Thumb item={item} index={index} total={media.length} />
              </button>
            ) : (
              <Thumb
                key={item.src}
                item={item}
                index={index}
                total={media.length}
              />
            ),
          )}
        </Row>
      ) : null}
    </div>
  );
};

export default Gallery;

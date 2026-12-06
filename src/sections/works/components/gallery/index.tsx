import { useCallback, useMemo, useState } from "react";
import "./style.css";
import { Row } from "../../../../components/flex";
import { GalleryMedia } from "../..";

const FlexibleMedia = ({
  className = "main-image-layer",
  selectedIndex,
  allMedia,
}: {
  allMedia: GalleryMedia[];
  className?: string;
  selectedIndex: number;
}) => {
  // What is actually mounted. Lags behind selectedIndex while the old media fades out.
  const [shownIndex, setShownIndex] = useState(selectedIndex);
  const shown = allMedia[shownIndex] ? shownIndex : selectedIndex;
  const fadingOut = shown !== selectedIndex;
  const selectedMedia = allMedia[shown];
  const classNameWithFade = `${className} ${fadingOut ? "fade-out" : "fade-in"}`;
  const alt = `Screenshot ${shown + 1} of ${allMedia.length}`;
  const style = useMemo(() => {
    return {
      "--media-aspect-ratio": selectedMedia.aspectRatio ?? "auto",
    } as React.CSSProperties;
  }, [selectedMedia.aspectRatio]);

  const onAnimationEndInternal = useCallback(() => {
    if (fadingOut) {
      setShownIndex(selectedIndex);
    }
  }, [fadingOut, selectedIndex]);

  const sharedProps = useMemo(
    () => ({
      className: classNameWithFade,
      onAnimationEnd: onAnimationEndInternal,
      style,
      src: selectedMedia.src,
      key: shown,
    }),
    [
      classNameWithFade,
      onAnimationEndInternal,
      selectedMedia.src,
      shown,
      style,
    ],
  );

  return selectedMedia.type === "embed" ? (
    <iframe
      {...sharedProps}
      title={alt}
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
    />
  ) : selectedMedia.type === "video" ? (
    <video
      {...sharedProps}
      aria-label={alt}
      preload="metadata"
      autoPlay
      loop
      muted
      playsInline
    />
  ) : (
    <img {...sharedProps} alt={alt} />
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
  item.type === "embed" ? (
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
        <FlexibleMedia allMedia={media} selectedIndex={safeIndex} />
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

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
  // Heavy embeds (Unity WebGL) only mount after an explicit click.
  const [activatedSrc, setActivatedSrc] = useState<string | null>(null);
  const style = useMemo(() => {
    return {
      "--media-aspect-ratio": selectedMedia.aspectRatio ?? "auto",
      // Numeric form ("16/9" -> 1.777) so CSS can do math with it.
      "--media-ratio": (() => {
        const [w, h] = (selectedMedia.aspectRatio ?? "16/9")
          .split("/")
          .map(Number);
        return w && h ? w / h : 16 / 9;
      })(),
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
    <div className="embed-frame" style={style}>
      {activatedSrc === selectedMedia.src ? (
        <iframe
          {...sharedProps}
          title={alt}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          key={shown}
          type="button"
          className={`embed-poster ${fadingOut ? "fade-out" : "fade-in"}`}
          onAnimationEnd={onAnimationEndInternal}
          onClick={() => setActivatedSrc(selectedMedia.src)}
          aria-label={selectedMedia.posterLabel ?? "Play interactive demo"}
        >
          {selectedMedia.thumbnailSrc && (
            <img src={selectedMedia.thumbnailSrc} alt="" decoding="async" />
          )}
          <span className="play-icon" aria-hidden="true">
            {"▶"}
          </span>
          {selectedMedia.posterLabel && (
            <span className="poster-label">{selectedMedia.posterLabel}</span>
          )}
        </button>
      )}
    </div>
  ) : selectedMedia.type === "video" ? (
    <video
      {...sharedProps}
      aria-label={alt}
      preload="metadata"
      controls
      loop
      muted
      playsInline
      disablePictureInPicture
    />
  ) : (
    <img {...sharedProps} alt={alt} decoding="async" fetchPriority="high" />
  );
};

const Thumb = ({
  item,
  index,
  total,
  lazy,
}: {
  item: GalleryMedia;
  index: number;
  total: number;
  /** Only safe when the thumb has a size before it loads (see Gallery). */
  lazy?: boolean;
}) => {
  const loadingProps = lazy
    ? ({ loading: "lazy", decoding: "async" } as const)
    : undefined;
  return item.type === "embed" || item.type === "video" ? (
    <div
      style={{ position: "relative" }}
      className="child embed-thumb"
      aria-label={`Video ${index + 1} of ${total}`}
    >
      <span className="play-icon">{"▶"}</span>
      {item.thumbnailSrc && (
        <img
          style={{ position: "absolute" }}
          className="child"
          src={item.thumbnailSrc}
          {...loadingProps}
          alt={`Screenshot ${index + 1} of ${total}`}
        />
      )}
    </div>
  ) : (
    <img
      className="child"
      src={item.src}
      {...loadingProps}
      style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined}
      alt={`Screenshot ${index + 1} of ${total}`}
    />
  );
};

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
          gap={12}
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
                <Thumb item={item} index={index} total={media.length} lazy />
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

import { useEffect, useRef, useState } from "react";
import { Row } from "../../components/flex";
import { Icon, ICONS } from "../../icons";
import "./style.css";
import { IconButton } from "../../components/iconButton";

const songs = ["1701654453", "1666749403"];
type SongType = {
  albumCoverUrl: string;
  artistName: string;
  songTitle: string;
  mediaPreviewUrl: string;
};

const MusicView = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [allSongs, setAllSongs] = useState<SongType[]>([]);
  const [currentSong, setCurrentSong] = useState<SongType | null>();
  

  useEffect(() => {
    (async () => {
      const url = `https://itunes.apple.com/lookup?id=${songs.join(",")}`;
      const response = await fetch(url);
      const json = await response.json();
      const res: SongType[] = (json.results as any[]).map((song) => ({ 
        // The API returns 100px art; the same URL scheme serves larger sizes.
        albumCoverUrl: song.artworkUrl100.replace("100x100", "1000x1000"),
        artistName: song.artistName,
        songTitle: song.trackName,
        mediaPreviewUrl: song.previewUrl
      }))
      setAllSongs(res)
      setCurrentSong(res[1])
    })();
  }, []);

  return (
    <Row as="div" align="center" aria-label="Music">
      <div className={`vinyl${isPlaying ? " playing" : ""}`}>
        {currentSong && (
          <img
            style={{ borderRadius: "50%" }}
            alt={`Album art for ${currentSong.songTitle} by ${currentSong.artistName}`}
            src={currentSong.albumCoverUrl}
            width="400px"
            height="400px"
          />
        )}
      </div>

      <IconButton icon={ICONS.BACKWARD} label="Previous song"/>
      <audio
        style={{display: 'none'}}
          id="player"
          src={currentSong?.mediaPreviewUrl}
          controls
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        ></audio>
    </Row>
  );
};

export default MusicView;

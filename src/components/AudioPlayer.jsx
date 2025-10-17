// src/components/AudioPlayer.jsx
import { useRef } from "react";

const AudioPlayer = () => {
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  };

  return (
    <div style={{ 
      position: "fixed", top: 0, left: 0, right: 0, 
      background: "#000", color: "#fff", 
      display: "flex", alignItems: "center", 
      padding: "10px", zIndex: 1000 
    }}>
      <button onClick={togglePlay} style={{ marginRight: "1rem" }}>
        ▶️ / ⏸️
      </button>
      <span>해파리에 부름에 오신 걸 환영합니다.</span>
      <audio ref={audioRef} src="/jellysong.mp3" loop />
    </div>
  );
};

export default AudioPlayer;

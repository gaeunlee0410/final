import React, { useRef, useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import Home from './components/Home';
import Doctrine from './components/Doctrine';
import Evidence from './components/Evidence';
import Tenets from './components/Tenets';
import Tentacle from './components/Tentacle';
import Hymns from './components/Hymns';
import Vision from './components/Vision';
import Ranks from './components/Ranks';
import LucidusIntroPage from './components/LucidusIntroPage';
import LucidusSignup from "./components/LucidusSignup";
import InfiniteImage from './components/InfiniteImage';
import ImageViewer from "./components/ImageViewer";

const GlobalStyle = createGlobalStyle`
  body {
    background-color: #000000;  /* ✅ 완전 블랙 */
    margin: 0;
    padding: 0;
  }
`;

// 🔊 오디오 플레이어
function AudioPlayer() {
  const audioRef = React.useRef(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          console.log("Autoplay blocked — will start after first click");
        });
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div style={{
      position: "absolute",
      top: "15px",     // ✅ 위에서 약간 내려줌
      right: "15px",   // ✅ 오른쪽도 살짝 여백
      background: "transparent",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      padding: "8px 14px",  // ✅ 버튼과 글씨 주위도 여백
      zIndex: 9998,
    }}>
      <button
        onClick={togglePlay}
        style={{
          background: "transparent",
          border: "1px solid #fff",
          color: "#fff",
          padding: "5px 10px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        {isPlaying ? "⏸️" : "▶️"}
      </button>
      <span style={{ marginLeft: "12px" }}>
        JellyDeus 의 부름에 오신 걸 환영합니다...
      </span>

      <audio
        ref={audioRef}
        src="/jellysong.mp3"
        loop
        autoPlay
        style={{ display: "none" }}
      />
    </div>
  );
}


function JellyfishCursor() {
  useEffect(() => {
    const cursor = document.getElementById("jellyfish-cursor");
    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
      }
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <style>{`
        body, * {
          cursor: none !important;
        }
      `}</style>
      <img
        id="jellyfish-cursor"
        src="/images/jellycursor.png"
        alt="jellyfish cursor"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          pointerEvents: "none",
          width: "32px",
          height: "32px",
          zIndex: 9999,
          userSelect: "none",
          transition: "transform 0.07s ease-out",
          filter: "brightness(0) invert(1) drop-shadow(0 0 3px black) drop-shadow(0 0 6px black)",
        }}
      />
    </>
  );
}

// === 스타일 정의 ===
const Container = styled.div`
  max-width: min(90%, 1200px);
  margin: clamp(40px, 5vw, 80px) auto;
  padding: clamp(10px, 2vw, 40px);
  background-color: transparent;
  border-radius: 8px;
  min-height: 80vh;
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: clamp(10px, 2vw, 40px);
`;

const LogoLink = styled(Link)`
  color: #f0f0f0;
  text-decoration: none;
  font-size: clamp(20px, 5vw, 48px);
  transition: color 0.3s ease;
  animation: ${fadeIn} 1s ease-out;
  &:hover {
    color: #0000ff;
  }
`;

const Nav = styled.nav`
  margin-bottom: clamp(10px, 2vw, 30px);
  display: flex;
  flex-wrap: wrap;   /* ✅ 작은 화면에서 줄바꿈 허용 */
  justify-content: center;
  gap: clamp(8px, 2vw, 24px); /* 간격 반응형 */
`;

const NavLink = styled(Link)`
  color: #f0f0f0;
  text-decoration: none;
  font-size: clamp(14px, 1.8vw, 20px);  /* ✅ 작게 줄이지 않고 적당히 */
  padding: clamp(6px, 1vw, 12px) clamp(10px, 2vw, 18px);
  border-radius: 5px;
  transition: all 0.3s ease;
  position: relative;
  white-space: nowrap; /* ✅ 단어 안에서 줄바꿈 방지 (메뉴 단위 유지) */

  &:hover {
    color: #0000ff;
    background-color: rgba(255, 255, 255, 0.1);
  }

  &::before {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 100%; height: 2px;
    background-color: #0000ff;
    transform: scaleX(0);
    transform-origin: bottom right;
    transition: transform 0.3s ease;
  }

  &:hover::before {
    transform: scaleX(1);
    transform-origin: bottom left;
  }
`;


function App() {
  return (
    <>
      <GlobalStyle />
      <AudioPlayer />
      <JellyfishCursor />
      <Container>
        <Header>
          <LogoLink to="/">Eternal<br />JellyDeus</LogoLink>
        </Header>
        <Nav>
          <NavLink to="/doctrine">영원의<br />서막</NavLink>
          <NavLink to="/evidence">JellyDeus의<br />증표</NavLink>
          <NavLink to="/tentacle">촉수독<br />에너지</NavLink>
          <NavLink to="/tenets">해파리<br />교리7</NavLink>
          <NavLink to="/hymns">찬가와<br />의식</NavLink>
          <NavLink to="/vision">비전과<br />연대</NavLink>
          <NavLink to="/ranks">신도<br />등급</NavLink>
          <NavLink to="/LucidusIntroPage">가입<br />문의</NavLink>
          <NavLink to="/infinite">끝없는<br />서사들</NavLink>
        </Nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctrine" element={<Doctrine />} />
          <Route path="/evidence" element={<Evidence />} />
          <Route path="/tentacle" element={<Tentacle />} />
          <Route path="/tenets" element={<Tenets />} />
          <Route path="/hymns" element={<Hymns />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/ranks" element={<Ranks />} />
          <Route path="/lucidusintropage" element={<LucidusIntroPage />} />
          <Route path="/lucidus" element={<LucidusSignup />} />
          <Route path="/infinite" element={<InfiniteImage />} />
          <Route path="/image/:id" element={<ImageViewer />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;

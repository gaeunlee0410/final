import React from "react";
import EndlessGallery from "./EndlessGallery";

export default function InfiniteImage() {
  const images = [
    "/images/Image1.png",
    "/images/Image2.png",
    "/images/Image3.png",
    "/images/Image4.png",
    "/images/Image5.png",
    "/images/Image6.png",
    "/images/Image7.png",
  ];

  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      <EndlessGallery
        images={images}
        numColumns={3}
        numRows={6}         // 화면 세로에 몇 줄 유지할지
        gridSize={2}
        aspectRatio={16/9}
        fitMode="cover"
        padding={10}
        cameraZoomFactor={1.0}
      />
    </div>
  );
}

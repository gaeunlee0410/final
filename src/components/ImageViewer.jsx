
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ImageViewer() {
  const { id } = useParams();
  const navigate = useNavigate();

  // id는 배열 index 같은 값 → 실제 이미지 경로 매핑
  const images = [
    "/images/Image1.png",
    "/images/Image2.png",
    "/images/Image3.png",
    "/images/Image4.png",
    "/images/Image5.png",
    "/images/Image6.png",
    "/images/Image7.png",
  ];

  const imageSrc = images[id] || null;

  if (!imageSrc) return <div style={{ color: "white" }}>이미지를 찾을 수 없음</div>;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "black",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
      }}
    >
       >
      {/* 닫기 버튼 */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          background: "transparent",
          border: "none",
          color: "white",
          fontSize: "28px",
          cursor: "pointer",
          zIndex: 10001,
        }}
      >
        ✖
      </button>

      <img
        src={imageSrc}
        alt="확대 이미지"
        style={{
          maxWidth: "90%",
          maxHeight: "90%",
          borderRadius: "8px",
          boxShadow: "0 0 25px rgba(0,0,0,0.9)",
        }}
      />
    </div>
  );
}
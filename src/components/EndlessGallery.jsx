// src/components/EndlessGallery.jsx
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useNavigate } from "react-router-dom";

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function EndlessGallery({
  images = [],
  numColumns = 4,
  numRows = 6,
  padding = 10,
  gridSize = 1.5,
  aspectRatio = 16 / 9,
  dragSpeed = 2.5,
  scrollDirection = "both",
  fitMode = "cover",
  cameraZoomFactor = 1.2,
  style,
}) {
  const mountRef = useRef(null);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  // 🪼 해파리교 로딩 멘트 모음
  const loadingMessages = [
    "심해의 물결이 너를 맞이할 준비를 한다…",
    "촉수의 기도가 세포를 깨우는 중…",
    "투명한 살 속으로 빛이 스며든다…",
    "Jelly Deus의 숨결이 너를 감싸고 있다…",
    "파동이 네 심장과 공명하는 순간을 기다려라…",
    "검은 바다 속, 영원의 형상이 드러난다…",
    "해파리의 맥박과 너의 맥박이 하나가 된다…",
    "촉수독의 에너지가 흐름을 정화한다…",
    "빛 없는 바다에서 신성한 형상이 피어난다…",
    "지금, 너는 Eternal Medusa의 시선 속에 있다…",
  ];

  const [loadingMessage] = useState(
    loadingMessages[Math.floor(Math.random() * loadingMessages.length)]
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !images.length) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      (container.clientWidth / -2) * cameraZoomFactor,
      (container.clientWidth / 2) * cameraZoomFactor,
      (container.clientHeight / 2) * cameraZoomFactor,
      (container.clientHeight / -2) * cameraZoomFactor,
      1,
      1000
    );
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const galleryImages = shuffleArray(images);
    const cellWidth = (container.clientWidth * gridSize) / numColumns;
    const cellHeight = cellWidth / aspectRatio;
    const gridWidth = cellWidth * numColumns;
    const gridHeight = cellHeight * numRows;

    const planes = [];
    const loader = new THREE.TextureLoader();
    const baseGeometry = new THREE.PlaneGeometry(1, 1, 1, 1);

    let loaded = 0;
    const total = numColumns * numRows;

    for (let y = 0; y < numRows; y++) {
      for (let x = 0; x < numColumns; x++) {
        const material = new THREE.MeshBasicMaterial({ transparent: true });
        const mesh = new THREE.Mesh(baseGeometry, material);

        const index = (y * numColumns + x) % galleryImages.length;
        const src = galleryImages[index];

        const initialX = x * cellWidth - gridWidth / 2 + cellWidth / 2;
        const initialY = -y * cellHeight + gridHeight / 2 - cellHeight / 2;

        mesh.position.set(initialX, initialY, 0);
        mesh.userData.initialX = initialX;
        mesh.userData.initialY = initialY;
        mesh.userData.src = src;

        loader.load(
          src,
          (texture) => {
            texture.minFilter = THREE.LinearFilter;
            material.map = texture;
            material.needsUpdate = true;

            loaded++;
            if (loaded === total) {
              setIsLoading(false);
            }

            const imageAspect = texture.image.width / texture.image.height;
            const planeAspect = cellWidth / cellHeight;

            if (fitMode === "cover") {
              if (imageAspect > planeAspect) {
                mesh.scale.set(
                  cellHeight * imageAspect - padding,
                  cellHeight - padding,
                  1
                );
              } else {
                mesh.scale.set(
                  cellWidth - padding,
                  cellWidth / imageAspect - padding,
                  1
                );
              }
            } else {
              mesh.scale.set(cellWidth - padding, cellHeight - padding, 1);
            }
          }
        );

        planes.push(mesh);
        scene.add(mesh);
      }
    }

    // === 드래그 이동 ===
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      isDragging = false;
    const on = { x: 0, y: 0 };

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleMouseDown = (e) => {
      isDragging = true;
      on.x = tx + e.clientX * dragSpeed;
      on.y = ty - e.clientY * dragSpeed;
      container.style.cursor = "grabbing";
    };
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      if (scrollDirection === "horizontal" || scrollDirection === "both") {
        tx = on.x - e.clientX * dragSpeed;
      }
      if (scrollDirection === "vertical" || scrollDirection === "both") {
        ty = on.y + e.clientY * dragSpeed;
      }
    };
    const handleMouseUp = () => {
      isDragging = false;
      container.style.cursor = "grab";
    };

    const handleClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects(planes);
      if (intersects.length > 0) {
        const clicked = intersects[0].object;
        const idx = images.indexOf(clicked.userData.src);
        if (idx >= 0) navigate(`/image/${idx}`);
      }
    };

    container.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    container.addEventListener("click", handleClick);

    // === 무한 wrap 애니메이션 ===
    const tick = () => {
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;

      planes.forEach((p) => {
        p.position.x = p.userData.initialX - cx;
        p.position.y = p.userData.initialY - cy;

        if (p.position.x < -gridWidth / 2) {
          p.position.x += gridWidth;
          p.userData.initialX += gridWidth;
        } else if (p.position.x > gridWidth / 2) {
          p.position.x -= gridWidth;
          p.userData.initialX -= gridWidth;
        }

        if (p.position.y < -gridHeight / 2) {
          p.position.y += gridHeight;
          p.userData.initialY += gridHeight;
        } else if (p.position.y > gridHeight / 2) {
          p.position.y -= gridHeight;
          p.userData.initialY -= gridHeight;
        }
      });

      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    tick();

    return () => {
      container.removeChild(renderer.domElement);
      container.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      container.removeEventListener("click", handleClick);
    };
  }, [
    images,
    numColumns,
    numRows,
    padding,
    gridSize,
    aspectRatio,
    dragSpeed,
    scrollDirection,
    fitMode,
    cameraZoomFactor,
    navigate,
  ]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {isLoading && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "black",
            color: "white",
            zIndex: 10,
            fontSize: "20px",
            textAlign: "center",
            padding: "20px",
          }}
        >
          {loadingMessage}
        </div>
      )}
      <div
        ref={mountRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          cursor: "grab",
          background: "black",
          ...style,
        }}
      />
    </div>
  );
}

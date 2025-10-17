import React from 'react';
import styled, { keyframes } from 'styled-components';

const RanksContainer = styled.div`
  text-align: left;
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const RankSection = styled.div`
  margin-bottom: 20px;
  animation: ${fadeIn} 1s ease-out;
  opacity: 0;
  animation-fill-mode: forwards;

  &:nth-child(1) { animation-delay: 0.2s; }
  &:nth-child(2) { animation-delay: 0.4s; }
  &:nth-child(3) { animation-delay: 0.6s; }
  &:nth-child(4) { animation-delay: 0.8s; }
  &:nth-child(5) { animation-delay: 1s; }
  &:nth-child(6) { animation-delay: 1.2s; }
  &:nth-child(7) { animation-delay: 1.4s; }
`;

const RankTitle = styled.h3`
  margin-bottom: 5px;
`;

const SectionWithLines = styled.div`
  position: relative;
  padding-left: 20px;
  margin-bottom: 10px;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background-color: #0000ff;
  }
`;

// 각 단계별로 색상을 지정한 배열
const lineColors = [
  '#ffffff', // 1단계 - 하얀색
  '#c5d3fe', // 2단계 - 밝은 연파랑
  '#99b8fd', // 3단계 - 더 진한 연파랑
  '#6d9dfc', // 4단계 - 파랑빛
  '#417ffc', // 5단계 - 선명한 파랑
  '#145fff', // 6단계 - 진한 파랑
  '#0000ff', // 7단계 - 완전 파랑
];

const HorizontalLine = styled.hr`
  border: none;
  border-top: 2px solid ${({ color }) => color};
  margin: 10px 0;
`;

const JellyfishImage = styled.img`
  width: 100%;
  display: block;
  margin: 0 auto 30px;
`;

const Ranks = () => {
  return (
    <RanksContainer>
      <h2>해파리 교 신도 등급 체계 및 명칭</h2>
      <JellyfishImage src="/images/Main7.png" alt="해파리 이미지7" />
      <p>해파리 교에서는 신앙의 깊이와 수행의 정도에 따라 7단계의 등급이 존재하며, 각 등급은 해파리의 성장과 삶의 모습에서 영감을 받았습니다.</p>
      <hr />

      <RankSection>
        <RankTitle>1단계 — 투명자 (Lucidus)</RankTitle>
        <SectionWithLines>
          <p>막 입문한 신도로, 마음을 비우고 투명해지기 시작한 존재.</p>
        </SectionWithLines>
        <HorizontalLine color={lineColors[0]} />
      </RankSection>
      <RankSection>
        <RankTitle>2단계 — 유영자 (Fluctus)</RankTitle>
        <SectionWithLines>
          <p>흐름에 몸을 맡기고 자신을 바다에 적응시키는 단계.</p>
        </SectionWithLines>
        <HorizontalLine color={lineColors[1]} />
      </RankSection>
      <RankSection>
        <RankTitle>3단계 — 촉수자 (Tentaculus)</RankTitle>
        <SectionWithLines>
          <p>고통을 두려워하지 않고 촉수의 의미를 이해한 수행자.</p>
        </SectionWithLines>
        <HorizontalLine color={lineColors[2]} />
      </RankSection>
      <RankSection>
        <RankTitle>4단계 — 발광자 (Luminus)</RankTitle>
        <SectionWithLines>
          <p>어둠 속에서 스스로 빛을 내는 법을 배운 자.</p>
        </SectionWithLines>
        <HorizontalLine color={lineColors[3]} />
      </RankSection>
      <RankSection>
        <RankTitle>5단계 — 순환자 (Circulus)</RankTitle>
        <SectionWithLines>
          <p>모든 것이 순환함을 깨닫고 그 흐름을 자연스럽게 받아들이는 자.</p>
        </SectionWithLines>
        <HorizontalLine color={lineColors[4]} />
      </RankSection>
      <RankSection>
        <RankTitle>6단계 — 심해자 (Profundus)</RankTitle>
        <SectionWithLines>
          <p>가장 깊은 심연의 고요함을 이해하고, 혼란 속에서도 흔들리지 않는 고결한 자.</p>
        </SectionWithLines>
        <HorizontalLine color={lineColors[5]} />
      </RankSection>
      <RankSection>
        <RankTitle>7단계 — 대촉수 (Magna Tentaculus)</RankTitle>
        <SectionWithLines>
          <p>해파리 신의 의지를 대변하며, 가장 높은 위치에서 흐름을 가르치는 최고 지도자.</p>
        </SectionWithLines>
        <HorizontalLine color={lineColors[6]} />
      </RankSection>
    </RanksContainer>
  );
};

export default Ranks;

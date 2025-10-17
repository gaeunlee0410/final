import React from 'react';
import styled, { keyframes, css } from 'styled-components';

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

const HomeContainer = styled.div`
  text-align: center;
  padding: 40px;
  animation: ${fadeIn} 1s ease-out;
`;

const JellyfishImage = styled.img`
  width: 100%;
  box-shadow: 0 10px 10px rgba(0, 0, 0, 0.7);
  margin-bottom: 10px;
  opacity: 0;
  animation: ${fadeIn} 1s ease-out forwards;
  ${({ delay }) =>
    delay &&
    css`
      animation-delay: ${delay}s;
    `}
`;

const Title = styled.h1`
  font-size: 2.5em;
  margin-bottom: 20px;
  color: rgb(255, 255, 255);
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  animation: ${fadeIn} 1s ease-out;
`;

const Description = styled.p`
  font-size: 1.2em;
  line-height: 1.6;
  color: #aaa;
  max-width: 600px;
  margin: 0 auto 30px;
  animation: ${fadeIn} 1s ease-out;
`;

const imageList = [
  { src: "/images/Main1.png", alt: "해파리 이미지1" },
  { src: "/images/Main2.png", alt: "해파리 이미지2" },
  { src: "/images/Main3.png", alt: "해파리 이미지3" },
  { src: "/images/Main4.png", alt: "해파리 이미지4" },
  { src: "/images/Main5.png", alt: "해파리 이미지5" },
  { src: "/images/Main6.png", alt: "해파리 이미지6" },
  { src: "/images/Main7.png", alt: "해파리 이미지7" },
];

const Home = () => {
  return (
    <HomeContainer>
      <Title>Eternal JellyDeus</Title>
      <Description>
        영원한 메두사의 가르침에 오신 것을 환영합니다. 심해의 지혜를 탐구하고, 영원한 흐름에 몸을 맡기세요.
      </Description>
      {imageList.map((img, idx) => (
        <JellyfishImage
          key={img.src}
          src={img.src}
          alt={img.alt}
          delay={0.3 * idx}
        />
      ))}
    </HomeContainer>
  );
};

export default Home;

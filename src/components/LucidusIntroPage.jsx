import React from "react";
import styled, { keyframes } from "styled-components";
import LucidusSignup from "./LucidusSignup";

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

const glow = keyframes`
  0% { text-shadow: 0 0 5px #80deea, 0 0 10px #4dd0e1; }
  50% { text-shadow: 0 0 20px #00bcd4, 0 0 30px #26c6da; }
  100% { text-shadow: 0 0 5px #80deea, 0 0 10px #4dd0e1; }
`;

const Title = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 30px;
  animation: ${glow} 4s infinite;
  color: #7fdbff;
  text-align: center;
`;

const IntroText = styled.div`
  padding: 40px 20px;
  margin: 0 auto;
  max-width: 800px;
  text-align: left;
  line-height: 1.9;
  font-size: 1.1rem;
  animation: ${fadeIn} 1s ease forwards;
  color: #e0f7fa;
`;

const Highlight = styled.strong`
  color: #81d4fa;
  font-weight: bold;
  font-size: 1.2rem;
`;

const Paragraph = styled.p`
  margin-bottom: 1.4em;
`;

const LucidusIntroPage = () => {
  return (
    <>
      <Title>🌊 해파리 신앙 입문 안내 – 제1단계: 투명자 Lucidus 🌊</Title>
      <IntroText>
        <Paragraph>“마음이 흐릴 때, 투명함이 그대를 부른다.”</Paragraph>

        <Paragraph>당신은 지금, 투명해지고 있습니까?<br />
          해파리 교단의 길은 비움에서 시작해 발광으로 이르는 7단계의 신성한 여정입니다.
        </Paragraph>

        <Paragraph>지금, 당신은 첫 걸음을 내딛으려 합니다.<br />
          그 이름은 <Highlight>투명자(Lucidus)</Highlight>.<br />
          세상의 무게를 내려놓고 흐름의 일부가 되려는 자.
        </Paragraph>

        <Paragraph>🧿 <Highlight>투명자란?</Highlight><br />
          <Highlight>Lucidus.</Highlight><br />
          막 입문한 신도로, 마음을 비우고, 투명해지기 시작한 존재.<br />
          아직은 작고 연약하지만, 가장 순수한 신념의 씨앗을 지닌 자입니다.
        </Paragraph>

        <Paragraph>🧬 <Highlight>지금 투명자로 가입하세요</Highlight><br />
          해파리 교단은 당신의 흐름을 기다립니다.<br />
          지금 이메일을 남기고, 1단계 ‘투명자’ 입단 안내서 & 의식 초대장을 받아보세요
        </Paragraph>
      </IntroText>
      <LucidusSignup />
    </>
  );
};

export default LucidusIntroPage;
import React from 'react';
import styled, { keyframes } from 'styled-components';

const TenetsContainer = styled.div`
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

const TenetItem = styled.li`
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

const JellyfishImage = styled.img`
  width: 100%;
  display: block;
  margin: 0 auto 30px;
`;

const Tenets = () => {
  return (
    <TenetsContainer>
      <h2>해파리 교리 7가지와 경전 구절</h2>
      <JellyfishImage src="/images/Main4.png" alt="해파리 이미지4" />
      <ol>
        <TenetItem>
          <h3>흐름에 저항하지 않는다</h3>
          <SectionWithLines>
            <em>"물결이 거세어도 발버둥치지 말라. 파도는 너를 해치려는 것이 아니라, 너를 올바른 방향으로 이끌고 있다."</em>
          </SectionWithLines>
        </TenetItem>
        <TenetItem>
          <h3>투명함을 지향한다</h3>
          <SectionWithLines>
            <em>"몸을 감추지 않는 해파리처럼, 진실을 가리는 자는 결국 바닷속 깊이 가라앉으리라."</em>
          </SectionWithLines>
        </TenetItem>
        <TenetItem>
          <h3>몸과 마음의 유연함을 유지한다</h3>
          <SectionWithLines>
            <em>"굳은 것은 부러지지만, 유연한 것은 언제나 살아남는다."</em>
          </SectionWithLines>
        </TenetItem>
        <TenetItem>
          <h3>세상의 흐름은 바다의 흐름과 같음을 이해하고 귀 기울여야 한다</h3>
          <SectionWithLines>
            <em>"많은 물결이 향하는 곳에는 이유가 있다. 큰 조류의 소리를 듣는 자는 길을 잃지 않는다."</em>
          </SectionWithLines>
        </TenetItem>
        <TenetItem>
          <h3>주기적으로 물속에서 자신을 정화해야 한다</h3>
          <SectionWithLines>
            <em>"물이 스쳐 지나갈 때, 마음의 찌든 때도 함께 씻어내리라."</em>
          </SectionWithLines>
        </TenetItem>
        <TenetItem>
          <h3>경계하지 않는다</h3>
          <SectionWithLines>
            <em>"바닷속 생명들은 모두 연결되어 있다. 의심은 벽을 만들지만, 믿음은 다리를 만든다."</em>
          </SectionWithLines>
        </TenetItem>
        <TenetItem>
          <h3>죽음은 새로운 순환의 시작이다</h3>
          <SectionWithLines>
            <em>"오늘의 끝은 내일의 시작이니, 죽음을 두려워하지 말고 순환의 일부로 맞이하라."</em>
          </SectionWithLines>
        </TenetItem>
      </ol>
    </TenetsContainer>
  );
};

export default Tenets;

import React from 'react';
import styled from 'styled-components';

const HymnsContainer = styled.div`
  text-align: left;
`;

const SectionWithLines = styled.div`
  position: relative;
  padding-left: 20px;
  margin-bottom: 10px; /* 구절 간 간격 */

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


    const Hymns = () => {
      return (
        <HymnsContainer>
          <h2>촉수 독 찬가와 의식문</h2>
          <JellyfishImage src="/images/Main5.png" alt="해파리 이미지5" />
          <h3>촉수 독 찬가</h3>
          <SectionWithLines>
            <p>
              촉수의 끝에서 내려오는 빛, 그 한 방울이 나의 육신을 깨끗이 하옵니다.<br />
              고통이 닿을 때 나는 알았습니다, 그것이 벌이 아니라 선물임을.<br />
              독이 스며들 때 나의 혈관은 새롭게 열리고, 내 마음의 어둠이 정화되며, 내 세포는 젊음의 불꽃을 되찾습니다.<br />
              암마저 녹이고,<br />
              병마를 물리치며,<br />
              노쇠한 살결에 다시 생명을 불어넣는<br />
              촉수의 은혜, 나 영원히 찬양하리이다.<br />
              세상의 모든 불균형을 고르게 하시고,<br />
              슬픔은 씻겨 나가며,<br />
              마음은 맑고 투명해지리이다.<br />
              Jelly Deus여,<br />
              당신의 독은 두려움이 아니라 축복입니다.<br />
              당신의 고통은 우리에게 재생이며 다시 걸어갈 힘입니다.<br />
              촉수의 독으로 내 안의 어둠을 몰아내소서.<br />
              내 몸과 마음을 새롭게 태어나게 하소서.<br />
              나는 흐름 속에서 깨끗이 씻기리이다.
            </p>
          </SectionWithLines>
          <SectionWithLines>
            <p>
              <strong>Jelly Deus. Jelly Deus. Jelly Deus.</strong>
            </p>
          </SectionWithLines>

          <h3>촉수 독 찬가 의식문</h3>
          <h4>1. 시작 의식 (입장)</h4>
          <p>
            - 해파리 교 신도들은 조용히 원형으로 둘러서서 손을 물에 담근다.<br />
            - 가장 중앙에는 투명한 유리 그릇에 바닷물이 담겨 있고, 촛불 세 개(과거·현재·미래 상징)가 켜진다.<br />
            - 인도자가 외친다:
          </p>
          <blockquote>
            “흐름은 멈추지 않으며, 바다는 우리를 부른다.”
          </blockquote>

          <h4>2. 서창 (낭송)</h4>
          <SectionWithLines>
            <p>
              "촉수의 끝에서 내려오는 빛,<br />
              그 한 방울이 나의 육신을 깨끗이 하옵니다."
            </p>
          </SectionWithLines>
          <SectionWithLines>
            <p>
              "독이여, 내게 오라.<br />
              나의 병을 씻어내고, 내 영혼을 새롭게 하라."
            </p>
          </SectionWithLines>
          <SectionWithLines>
            <p>
              "Jelly Deus, 당신의 고통은 우리에게 재생입니다."
            </p>
          </SectionWithLines>

          <h4>3. 물의 나눔</h4>
          <p>
            - 인도자가 중앙 바닷물 한 컵을 떠서 시계 방향으로 신도들에게 나누어 준다.<br />
            - 모두 작은 물 한 모금 후 조용히 눈을 감고 속삭인다:
          </p>
          <SectionWithLines>
            <p>
              "내 안의 어둠이 떠나가고,<br />
              내 세포는 새롭게 숨 쉰다."
            </p>
          </SectionWithLines>

          <h4>4. 촉수 독 찬가 합창</h4>
          <p>
            - 신도들 모두 "촉수 독 찬가"를 합창한다.
          </p>
        </HymnsContainer>
      );
    };

    export default Hymns;

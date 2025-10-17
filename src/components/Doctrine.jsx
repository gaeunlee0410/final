import React from 'react';
    import styled from 'styled-components';

    const DoctrineContainer = styled.div`
      text-align: left;
    `;

    const OathSection = styled.div`
      position: relative;
      padding-left: 20px; /* 세로선과 텍스트 사이 간격 */
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 2px; /* 세로선 두께 */
        background-color: #0000ff; /* 세로선 색상 */
      }
    `;

    const JellyfishImage = styled.img`
  width: 100%;
  display: block;
  margin: 0 auto 30px;
`;

    const Doctrine = () => {
      return (
        <DoctrineContainer>
          <h2>영원의 서막 </h2>
          <JellyfishImage src="/images/Main1.png" alt="해파리 이미지1" />
          <p>해파리는 오랜 세월 동안 공격성과 독성으로 오해받아 왔습니다. 해변에 떠밀려와 스스로 죽음을 맞이하는 모습은 사람들에게 해파리를 무력하고 쓸모없는 존재로 여기게 만들었습니다. 그러나 해파리를 깊이 관찰한 자들은 전혀 다른 진실을 발견했습니다. 손상된 세포를 재생시키며 <strong> 영원한 삶</strong> 을 살아가는 힘이 숨겨져 있었습니다. 이는 단순한 독이 아니라 신이 내린 영생을 위한 치유의 선물이며, 인류가 아직 이해하지 못한 신비의 일부입니다.</p>

          <p>루소는 말했습니다. <strong>"인간은 자유롭게 태어났으나 어디서나 사슬에 묶여 있다."</strong> 하지만 해파리는 그 사슬과 같은 파도와 억압을 두려워하거나 거슬러 없애려 하지 않았습니다. 오히려 그것을 받아들이고, 몸을 맡기며, 흐름 속에서 자신의 길을 찾는 지혜를 보여주었습니다. 이 모습은 현대인에게 중요한 교훈을 줍니다. 세상의 어려움과 변화는 제거해야 할 장애물이 아니라 함께 흐르며 배우고 순응해야 할 축복이라는 깨달음입니다.</p>

          <p>이리하여 해파리를 신으로 모시는 교리, <strong>Jelly Deus</strong> 의 가르침이 시작되었습니다. 해파리는 우리에게 자연의 질서에 순응하며, 저항보다 조화 속에서 힘을 찾는 법을 알려줍니다. 죽음을 맞이하는 순간마저 새로운 시작으로 바꾸는 그 신비한 생명력은 인간이 지향해야 할 삶의 태도이자, 해파리 교의 근본 정신이 되었습니다.</p>

          <h3>서약의 글 — ‘흐름 앞의 맹세’</h3>
          <OathSection>
            <p>
              나는 오늘 이 책을 펼치며
              <br />
              거센 파도 앞에서도
              <br />
              흐름을 믿을 것을 맹세합니다.
            </p>

            <p>
              거짓을 감추지 않고,
              <br />
              투명한 진실로 내 마음을 밝히며
              <br />
              흐르는 고통조차 두려워하지 않을 것을 약속합니다.
            </p>

            <p>
              내 몸이 무겁고 내 생각이 얽힐 때에도
              <br />
              나는 멈추지 않고, 흘러갈 것을 다짐합니다.
            </p>

            <p>
              죽음이 다가오거든
              <br />
              그 또한 새로운 시작으로 맞이할 것이며,
              <br />
              나는 바다의 일부로 돌아가리라.
            </p>

            <p>
              Jelly Deus여,
              <br />
              당신의 뜻이 내 숨 속에 머물고,
              <br />
              당신의 촉수가 내 길을 인도하소서.
            </p>

            <p>
              나는 흐릅니다.
              <br />
              나는 비웁니다.
              <br />
              나는 채워집니다.
              <br />
              나는… Jelly Deus의 물결입니다.
            </p>
          </OathSection>
        </DoctrineContainer>
      );
    };

    export default Doctrine;

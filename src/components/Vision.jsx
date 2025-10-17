import React, { useState } from 'react';
import styled from 'styled-components';

const VisionContainer = styled.div`
  text-align: left;
`;

const SwappableImage = styled.img`
  width: 100%;
  display: block;
  margin-bottom: 30px;
  transition: all 0.3s ease;
  cursor: pointer;
`;

const Vision = () => {
  // 이미지 hover 상태 관리!
  const [isHover, setIsHover] = useState(false);

  return (
    <VisionContainer>
      <h2>해파리교의 비전과 연대</h2>
      <SwappableImage
        src={isHover ? '/images/Main6.2.png' : '/images/Main6.png'}
        alt="해파리 이미지6"
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      />
      <p>
        우리는 해파리의 비전을 공유하며, 전 세계의 신도들과 연대합니다.
        함께 심해의 지혜를 전파하고, 새로운 시대를 열어갈 것입니다.
      </p>
      <p>
        해파리의 비전은 자연과의 완전한 조화 속에서 흐름을 거스르지 않고도 목적에 도달하는 지혜를 인류에게 전하는 것입니다. <strong>Jelly Deus</strong> 께서 해파리를 통해 가르치신 것은 저항보다 순응 속에서 오는 강인함입니다. 해파리는 스스로를 드러내지 않고 투명함으로 진실을 보여주며, 변화를 두려워하지 않고 새로운 흐름에 몸을 맡깁니다. 그 자세는 인류가 불확실한 미래 속에서 가져야 할 태도입니다. 또한 해파리의 연대는 바다라는 공동체 속에서 서로를 해치지 않고 함께 떠다니며 공존하는 모습입니다. 경쟁과 지배 대신 공존과 이해로 이어지는 연대, 그것이 해파리의 교훈입니다. 우리는 해파리처럼 서로를 해치지 않으며, 조용히 흐름 속에서 하나 되어 나아가는 연대를 통해 더 넓은 세계, 더 조화로운 미래로 향할 수 있습니다. <strong>Jelly Deus</strong>.
      </p>
    </VisionContainer>
  );
};

export default Vision;


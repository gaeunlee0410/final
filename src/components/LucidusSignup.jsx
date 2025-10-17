import React, { useState } from "react";
import styled, { keyframes } from "styled-components";

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

const FormWrapper = styled.div`
  max-width: 600px;
  margin: 60px auto;
  padding: 40px;
  border-radius: 16px;
  background-color: rgba(255, 255, 255, 0.04);
  color: #e0f7fa;
  text-align: center;
  box-shadow: 0 0 20px rgba(0, 191, 255, 0.2);
  animation: ${fadeInUp} 1s ease forwards;
`;

const EmailInput = styled.input`
  padding: 12px;
  width: 100%;
  margin: 20px 0;
  border: 1px solid #81d4fa;
  border-radius: 8px;
  background: transparent;
  color: #fff;
  font-size: 1rem;
  transition: border 0.3s;

  &:focus {
    outline: none;
    border-color: #00bcd4;
  }
`;

const SubmitButton = styled.button`
  padding: 12px 30px;
  background-color: #0077ff;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056cc;
  }
`;

const SuccessMessage = styled.div`
  margin-top: 20px;
  padding: 15px;
  border-radius: 12px;
  background: linear-gradient(270deg, #00e5ff, #0091ea);
  background-size: 800px 100%;
  animation: ${shimmer} 2s infinite linear;
  color: #000;
  font-weight: bold;
`;

const LucidusSignup = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    setSubmitted(true);
  };

  return (
    <FormWrapper>
      <h2>🧬 투명자로 입문하기</h2>
      <p>흐름에 몸을 맡기세요. 메일로 의식 초대장을 보내드립니다.</p>

      <form
        action="https://sibforms.com/serve/MUIFABaIfw4HwLT347oJXJXPijpTUPWJlHfqT6p-vMA1et2UxO2crlKOC46y6my6jzQm7MammrGcn5p_cQLZD-2MLWJ3ktPi8wFwzAqrcZmx4F9w2tW-xtQ8rhtl8m7l6Fyd9rs1MnQ5oBn9B2pd1RAn1fUvZ4VQg2OrtzKx-vtu55yx5cG02srwAhdd6DAr4TmNTi494wzFEAeY" // Brevo의 실제 form URL로 바꿔주세요
        method="POST"
        target="_blank"
        noValidate
        onSubmit={handleSubmit}
      >
        <EmailInput
          type="email"
          name="EMAIL"
          placeholder="신도의 이메일 주소"
          required
        />
        <SubmitButton type="submit">입단 의사 밝히기</SubmitButton>
      </form>

      {submitted && (
        <SuccessMessage>
          🎉 입문 요청이 전송되었습니다! 메일함을 확인하세요.
        </SuccessMessage>
      )}
    </FormWrapper>
  );
};

export default LucidusSignup;

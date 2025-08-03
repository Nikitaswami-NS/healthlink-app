import styled from 'styled-components';

export const ProfileContainer = styled.div`
  background-image: radial-gradient( #ffffffff, #c6e3e5ff, #a7dee2ff, #89dee2);
  padding: 2rem;
  height: 100vh;
  max-width: 100%;
  display: flex;
  justify-content: center;
`;

export const DoctorName = styled.h1`
  color: #2e4450;
  font-family: "bree Sans";
  font-size: 58px;
  font-weight: 700;
`;

export const Info = styled.div`
  width: 80%;
  background: #fff;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

export const BookButton = styled.button`
  margin-top: 1rem;
  padding: 10px 20px;
  background-color: #93cdd4ff;
  color: #2e4450;
  font-weight: 600;
  border: none;
  border-radius: 8px;
`;

export const InfoText = styled.p`
  color: #2e4450;
  font-family: "Roboto";
  font-size: 20px;
  line-height: 1.35;
`;

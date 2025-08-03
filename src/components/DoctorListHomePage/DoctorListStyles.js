import styled from 'styled-components';

export const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-left: 4rem;
`;

export const Container = styled.div`
  background-image: radial-gradient(#ffffff, #89dee2);
  min-height: 100vh;
  padding: 2rem;
`;

export const MainHeading = styled.h1`
  color: #2e4450;
  font-family: "bree Sans";
  font-size: 64px;
  font-weight: 700;
  text-align: center;
`;

export const SearchInputDiv = styled.div`
  width: 100%;
  margin-bottom: 1rem;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  margin: 0 auto;  
`;

export const SearchInput = styled.input`
  width: 70%;
  padding: 10px;
  margin-bottom: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

export const Card = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: row;

  @media (min-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const DoctorImage = styled.img`
  width: 50%;
  height: 200px;
  object-fit: cover;
  border-radius: 10px;
  margin-right: 1rem;

  @media (min-width: 768px) {
    width: 100%;
    height: 600px;
    margin-left: 15px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  }
`;

export const CardDetails = styled.div`
  width: 100%;
  object-fit: cover;
  border-radius: 10px;
  padding-top: 50px;
  text-align: center;
`;

export const DocName = styled.h1`
  color: #2e4450;
  font-family: "Roboto";
  font-size: 24px;
`;

export const DocSpecialization = styled.p`
  color: #2e4450;
  font-family: "Roboto";
  font-size: 22px;
`;


export const DocStatus = styled.p`
  color: #2e4450;
  font-family: "Roboto";
  font-size: 18px;
`;

export const FlexDiv = styled.div`
  @media (min-width: 768px) {
    max-width: 30%;
    display: flex;
    flex-wrap: wrap;
  }
`;

export const ViewProfileBtn = styled.button`
  margin-top: 1rem;
  padding: 10px 20px;
  background-color:  #93cdd4ff;
  color: white;
  border: none;
  border-radius: 8px;

  a:hover {
    color: black;
    background-color: #c3c7c8ff;
  }
`;


import styled from 'styled-components';

export const FormPage = styled.form`
  height: 100vh;
  background: #89dee2;
  margin-top: 0;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const FormContainer = styled.form`
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem;
  background: #ffffffff;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  margin: 0;
`;

export const Field = styled.div`
  margin-bottom: 1rem;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
`;

export const SubmitButton = styled.button`
  padding: 10px 20px;
  background-color: #93cdd4ff;
  color: #2e4450;
  font-weight: 600;
  border: none;
  border-radius: 6px;
`;
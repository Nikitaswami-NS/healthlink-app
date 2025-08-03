import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DoctorListHomePage from './components/DoctorListHomePage/DoctorListHomePage';
import DoctorProfile from './components/DoctorProfile/DoctorProfile';
import BookAppointment from './components/BookAppointment/BookAppointment';
import GlobalStyle from './styles/GlobalStyle';

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <Routes>
        <Route path="/" element={<DoctorListHomePage />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/doctor/:id/book" element={<BookAppointment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

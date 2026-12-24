import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import RegistrationPage from './pages/RegistrationPage';
import Registrations from './pages/Registrations';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/registrations" element={<Registrations />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>Submitted by Aryan Choudhary | Roll No: 2500320100307</footer>
    </BrowserRouter>
  );
}

export default App;

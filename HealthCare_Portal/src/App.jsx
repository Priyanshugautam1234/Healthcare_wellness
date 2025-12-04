import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Provider from './pages/Provider';
import Profile from './pages/Profile';
import WellnessCouncil from './pages/WellnessCouncil';
import Messages from './pages/Messages';
import BookAppointment from './pages/BookAppointment';

function App() {
  const location = useLocation();
  // Hide navbar on login and register pages
  const hideNavbar = ['/login', '/register'].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/provider" element={<Provider />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/wellness-council" element={<WellnessCouncil />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
      </Routes>
    </>
  );
}

export default App;

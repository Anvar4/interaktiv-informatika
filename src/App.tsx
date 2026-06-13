import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Lessons from './pages/Lessons';
import LessonDetail from './pages/LessonDetail';
import Tasks from './pages/Tasks';
import Tests from './pages/Tests';
import Dashboard from './pages/Dashboard';
import Teacher from './pages/Teacher';
import Admin from './pages/Admin';
import Profile from './pages/Profile';
import Methodology from './pages/Methodology';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

const NO_FOOTER_ROUTES = ['/login', '/register'];

function Layout() {
  const location = useLocation();
  const hideFooter = NO_FOOTER_ROUTES.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/lessons/:id" element={<LessonDetail />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AuthProvider>
          <Layout />
        </AuthProvider>
      </AppProvider>
    </BrowserRouter>
  );
}

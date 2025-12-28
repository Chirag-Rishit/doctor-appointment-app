import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LoginPage from "./components/pages/LoginPage";
import PatientDashboard from "./components/pages/PatientDashboard";
import DoctorDashboard from "./components/pages/DoctorDashboard";
import NotFound from "./components/pages/NotFound";
import AppointmentModal from './components/Modal/AppointmentModal';
import ProfileModal from './components/Modal/ProfileModal';
import DoctorModal from './components/Modal/DoctorModal';

// Dashboard Layout Component
const DashboardLayout = ({ children, onOpenModal }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="app">
      <Header 
        onOpenModal={onOpenModal} 
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      <div className="app-layout">
        {/* <Sidebar onOpenModal={onOpenModal} isOpen={isSidebarOpen} /> */}
        <main className={`main-content ${!isSidebarOpen ? 'sidebar-closed' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState({});

  const openModal = (modalType, data = {}) => {
    setActiveModal(modalType);
    setModalData(data);
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalData({});
  };

  const renderModal = () => {
    switch(activeModal) {
      case 'appointment':
        return <AppointmentModal onClose={closeModal} />;
      case 'profile':
        return <ProfileModal onClose={closeModal} userData={modalData} />;
      case 'doctor':
        return <DoctorModal onClose={closeModal} doctorData={modalData} onOpenModal={openModal} />;
      default:
        return null;
    }
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route 
            path="/login" 
            element={<LoginPage />}
          />
          <Route 
            path="/patient-dashboard" 
            element={
              <DashboardLayout onOpenModal={openModal}>
                <PatientDashboard onOpenModal={openModal} />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/doctor-dashboard" 
            element={
              <DashboardLayout onOpenModal={openModal}>
                <DoctorDashboard onOpenModal={openModal} />
              </DashboardLayout>
            } 
          />
          <Route 
            path="*" 
            element={<NotFound />}
          />
        </Routes>
        {renderModal()}
      </div>
    </Router>
  );
}

export default App;
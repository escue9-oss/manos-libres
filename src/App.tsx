import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Toast from './components/Toast';
import Ventas from './components/Ventas';
import Personal from './components/Personal';
import Contactos from './components/Contactos';
import Dashboard from './components/Dashboard';
import { loadSalesData, loadAttendanceData, loadContactsData } from './lib/loadData';
import './App.css';

function App() {
  React.useEffect(() => {
    loadSalesData();
    loadAttendanceData();
    loadContactsData();
  }, []);

  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/ventas" element={<Ventas />} />
          <Route path="/personal" element={<Personal />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/" element={<Ventas />} />
        </Routes>
        <BottomNav />
        <Toast />
      </div>
    </Router>
  );
}

export default App;
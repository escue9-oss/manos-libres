import React from 'react';
import logo from '../assets/logo.jpg'; // Assuming we copy the logo

const Header: React.FC = () => {
  const [time, setTime] = React.useState(new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }));

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-logo">
        <img src={logo} alt="Logo" />
        <h1 className="header-title">
          <span>MANOS</span> <span>LIBRES</span>
        </h1>
      </div>
      <div className="header-time">{time} <span style={{ color: 'var(--green)' }}>●</span></div>
    </header>
  );
};

export default Header;
import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="menu-icon">
        <span></span><span></span><span></span>
      </div>
      <div className="user-info">
        <span className="welcome-text">Bienvenido, Ariel Moreira</span>
        <div className="avatar"></div>
      </div>
    </header>
  );
};

export default Header;
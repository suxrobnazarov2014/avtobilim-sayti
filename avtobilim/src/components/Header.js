import React from 'react';

const Header = ({ onNavigate }) => {
  return (
    <header className="header">
      <div className="header-content">
        <a href="/" className="logo" onClick={() => onNavigate('/')}>🚗 AvtoBilim.uz</a>
        <nav>
          <ul className="nav-links">
            <li><a href="#/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }}>Bosh sahifa</a></li>
            <li><a href="#/exam" onClick={(e) => { e.preventDefault(); onNavigate('/exam'); }}>Real Imtihon</a></li>
            <li><a href="#/marathon" onClick={(e) => { e.preventDefault(); onNavigate('/marathon'); }}>Marafon</a></li>
            <li><a href="#/random" onClick={(e) => { e.preventDefault(); onNavigate('/random'); }}>Tasodifiy</a></li>
            <li><a href="#/lessons" onClick={(e) => { e.preventDefault(); onNavigate('/lessons'); }}>Darslar</a></li>
            <li><a href="#/stats" onClick={(e) => { e.preventDefault(); onNavigate('/stats'); }}>📊 Statistika</a></li>
            <li><a href="#/settings" onClick={(e) => { e.preventDefault(); onNavigate('/settings'); }}>⚙️ Sozlamalar</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

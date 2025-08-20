import React from 'react';
import { Image } from '../ui';
import './Header.css';

const Header = ({ title, showLogo = true }) => {
  return (
    <header className="header">
      {showLogo && (
        <div className="header-logos">
          <Image 
            src="/images/chata-verde.svg" 
            alt="ChataVerde" 
            className="chataVerde"
            placeholder="Chata"
          />
          <Image 
            src="/images/app-logo.svg" 
            alt="App Logo" 
            className="appTitle"
            placeholder="Logo"
          />
        </div>
      )}
      {title && (
        <h1 className="header-title recoleta-text">{title}</h1>
      )}
    </header>
  );
};

export default Header;

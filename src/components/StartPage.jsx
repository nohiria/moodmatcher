import React from 'react';
import { useNavigate } from 'react-router-dom';
import chataLogo from '../assets/chata-logo.webp';
import appLogo from '../assets/app-logo.png';
import chataVerde from '../assets/chata-verde.webp';

const StartPage = () => {
  const navigate = useNavigate();

  return (
    <div className="split-background">
      <div className="content">
        <div className="top">
          <img src={chataVerde} alt="ChataVerde" className="chataVerde" />
          <img src={appLogo} alt="App Logo" className="appTitle" />
          <h1 className="appTitle recoleta-text">Descubre tu mood de hoy</h1>
        </div>
        <button onClick={() => navigate('/quiz')} className="startButton">
          QUIERO SABER
        </button>
        <div className="startFoot">
          <p>BY</p>
          <img src={chataLogo} alt="Chata Logo" className="logo" />
        </div>
      </div>
    </div>
  );
};

export default StartPage;

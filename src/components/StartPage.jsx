import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui';
import { Header, Footer } from './layout';

const StartPage = () => {
  const navigate = useNavigate();

  return (
    <div className="split-background">
      <div className="content">
        <Header title="Descubre tu mood de hoy" />
        
        <Button 
          variant="primary" 
          onClick={() => navigate('/quiz')}
          className="start-button"
        >
          QUIERO SABER
        </Button>
        
        <Footer />
      </div>
    </div>
  );
};

export default StartPage;

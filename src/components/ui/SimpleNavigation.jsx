import React from 'react';
import { Button } from './';
import './SimpleNavigation.css';

const SimpleNavigation = ({ 
  currentQuestion, 
  totalQuestions, 
  onPrevious, 
  onNext,
  canGoPrevious = true,
  canGoNext = true,
  className = '' 
}) => {
  return (
    <div className={`simple-navigation ${className}`}>
      <Button
        variant="secondary"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="nav-btn nav-prev"
      >
        ← Anterior
      </Button>
      
      <div className="nav-info">
        <span className="question-counter">
          {currentQuestion} de {totalQuestions}
        </span>
      </div>
      
      <Button
        variant="secondary"
        onClick={onNext}
        disabled={!canGoNext}
        className="nav-btn nav-next"
      >
        Siguiente →
      </Button>
    </div>
  );
};

export default SimpleNavigation;

import React from 'react';
import { Card, Button, ProgressBar } from '../ui';
import './QuestionCard.css';

const QuestionCard = ({ 
  question, 
  options, 
  currentQuestion, 
  totalQuestions, 
  onSelect,
  selectedAnswer = null
}) => {
  return (
    <Card variant="question">
      <ProgressBar 
        current={currentQuestion} 
        total={totalQuestions} 
      />
      
      <h2 className="question-title">{question}</h2>
      
      <div className="options-container">
        {options.map((option, index) => {
          const isSelected = selectedAnswer && selectedAnswer.includes(option.moods[0]);
          
          return (
            <Button
              key={index}
              variant={isSelected ? "primary" : "option"}
              onClick={() => onSelect(option.moods)}
              className={`option-button ${isSelected ? 'selected' : ''}`}
            >
              {option.text}
            </Button>
          );
        })}
      </div>
    </Card>
  );
};

export default QuestionCard;

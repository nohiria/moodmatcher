import React, { createContext, useContext, useState } from 'react';

const QuizContext = createContext();

export const useQuizContext = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuizContext debe ser usado dentro de QuizProvider');
  }
  return context;
};

export const QuizProvider = ({ children }) => {
  const [answers, setAnswers] = useState([]);
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  const finishQuiz = (finalAnswers) => {
    setAnswers(finalAnswers);
    setIsQuizComplete(true);
  };

  const resetQuiz = () => {
    setAnswers([]);
    setIsQuizComplete(false);
  };

  const value = {
    answers,
    isQuizComplete,
    finishQuiz,
    resetQuiz
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};

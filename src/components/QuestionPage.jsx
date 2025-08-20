import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../hooks';
import { useQuizContext } from '../context/QuizContext';
import { SimpleNavigation } from './ui';
import QuestionCard from './quiz/QuestionCard';

const QuestionPage = () => {
  const navigate = useNavigate();
  const { finishQuiz } = useQuizContext();
  const { 
    currentQuestion, 
    currentQuestionIndex,
    totalQuestions, 
    currentQuestionData, 
    selectOption,
    goToPrevious,
    goToNext,
    getCurrentAnswer
  } = useQuiz();

  const handleSelect = (moods) => {
    const result = selectOption(moods);
    
    if (result.isComplete) {
      finishQuiz(result.finalMoods);
      navigate('/result');
    }
  };

  const handlePrevious = () => {
    goToPrevious();
  };

  const handleNext = () => {
    goToNext();
  };

  const canGoPrevious = currentQuestionIndex > 0;
  const canGoNext = currentQuestionIndex < totalQuestions - 1;

  return (
    <div className="quiz-background">
      <div className="content">
        <QuestionCard
          question={currentQuestionData.question}
          options={currentQuestionData.options}
          currentQuestion={currentQuestion}
          totalQuestions={totalQuestions}
          onSelect={handleSelect}
          selectedAnswer={getCurrentAnswer()}
        />
        
        <SimpleNavigation
          currentQuestion={currentQuestion}
          totalQuestions={totalQuestions}
          onPrevious={handlePrevious}
          onNext={handleNext}
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
        />
      </div>
    </div>
  );
};

export default QuestionPage;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMoodAnalysis } from '../hooks';
import { useQuizContext } from '../context/QuizContext';
import MoodResult from './result/MoodResult';

const ResultPage = () => {
  const navigate = useNavigate();
  const { answers, resetQuiz } = useQuizContext();
  const analysis = useMoodAnalysis(answers);

  const handleRetry = () => {
    resetQuiz();
    navigate('/');
  };

  if (!analysis) {
    return <div>Error: No hay respuestas para analizar</div>;
  }

  return (
    <MoodResult
      moodData={analysis.moodData}
      bgColor={analysis.bgColor}
      onRetry={handleRetry}
    />
  );
};

export default ResultPage;

import { useState } from 'react';
import questions from '../data/questions';

export const useQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedMoods, setSelectedMoods] = useState([]);
  const [answers, setAnswers] = useState({});

  const totalQuestions = questions.length;
  const currentQuestionData = questions[currentQuestion];

  const selectOption = (moods) => {
    // Guardar la respuesta actual
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: moods
    }));
    
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      return { isComplete: false };
    } else {
      // Obtener todas las respuestas finales
      const finalAnswers = Object.values({
        ...answers,
        [currentQuestion]: moods
      }).flat();
      return { isComplete: true, finalMoods: finalAnswers };
    }
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const goToNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const getCurrentAnswer = () => {
    return answers[currentQuestion] || null;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedMoods([]);
    setAnswers({});
  };

  return {
    currentQuestion: currentQuestion + 1,
    currentQuestionIndex: currentQuestion,
    totalQuestions,
    currentQuestionData,
    selectOption,
    goToPrevious,
    goToNext,
    getCurrentAnswer,
    resetQuiz,
    selectedMoods,
    answers
  };
};

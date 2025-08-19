import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import questions from '../data/questions';

const QuestionPage = ({ onFinish }) => {
  const [current, setCurrent] = useState(0);
  const [selectedMoods, setSelectedMoods] = useState([]);
  const navigate = useNavigate();

  const handleSelect = (moods) => {
    setSelectedMoods((prev) => [...prev, ...moods]);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      onFinish(selectedMoods.concat(moods));
      navigate('/result');
    }
  };

  const q = questions[current];

  return (
    <div className="quiz-background">
      <div className="content"></div>
      <h2>{q.question}</h2>
      <div className="options">
        {q.options.map((opt, index) => (
          <button key={index} onClick={() => handleSelect(opt.moods)}>
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionPage;

import { useState } from 'react';
import questions from './data/questions';
import collections from './data/collections';

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const current = questions[index];

  const handleAnswer = (option) => {
    setAnswers([...answers, option.collection]);
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      // Determine result
      const freq = {};
      answers.forEach((col) => {
        freq[col] = (freq[col] || 0) + 1;
      });
      freq[option.collection] = (freq[option.collection] || 0) + 1;

      const top = Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
      alert(
        `Tu colección es: ${collections[top].name}\n${collections[top].description}`
      );
      window.location.reload(); // Reinicia para volver a portada
    }
  };

  return (
    <div className="quiz">
      <h2>{current.question}</h2>
      <ul>
        {current.options.map((opt, i) => (
          <li key={i}>
            <button onClick={() => handleAnswer(opt)}>{opt.text}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
import React from 'react';
import { useNavigate } from 'react-router-dom';
import collections from '../data/collections';

// Mapa de colores por mood
const moodColors = {
  rojo: '#fff',
  morado: '#b39ddb',
  arcoiris: '#ffd700',
  spray: '#80deea',
  mix: '#cccccc',
};

const ResultPage = ({ answers }) => {
  const navigate = useNavigate();

  // Contar los moods seleccionados
  const moodCount = answers.reduce((acc, mood) => {
    acc[mood] = (acc[mood] || 0) + 1;
    return acc;
  }, {});

  // Encontrar el mood con mayor frecuencia
  const [dominantMood] = Object.entries(moodCount).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const moodData = collections[dominantMood];
  const bgColor = moodColors[dominantMood] || '#ffffff';

  if (!moodData) {
    return <div>Error: mood no encontrado</div>;
  }

  return (
    <div
      className="result-page"
      style={{
        backgroundColor: bgColor,
        minHeight: '100vh',
        padding: '40px',
        color: '#222',
        transition: 'background-color 0.5s ease',
      }}
    >
      <h2>{moodData.title}</h2>
      <p>{moodData.description}</p>

      <div className="gallery">
        {moodData.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Mood ${dominantMood} ${index}`}
            className="gallery-img"
          />
        ))}
      </div>

      <button onClick={() => navigate('/')} className="retry-button">
        🔁 Intentar de nuevo
      </button>
    </div>
  );
};

export default ResultPage;

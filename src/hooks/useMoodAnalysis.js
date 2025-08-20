import { useMemo } from 'react';
import collections from '../data/collections';

// Mapa de colores por mood
const moodColors = {
  rojo: '#fff',
  morado: '#b39ddb',
  arcoiris: '#ffd700',
  spray: '#80deea',
  mix: '#cccccc',
};

export const useMoodAnalysis = (answers) => {
  const analysis = useMemo(() => {
    if (!answers || answers.length === 0) {
      return null;
    }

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

    return {
      dominantMood,
      moodData,
      bgColor,
      moodCount,
      totalAnswers: answers.length
    };
  }, [answers]);

  return analysis;
};

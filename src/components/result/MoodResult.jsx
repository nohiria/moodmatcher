import React from 'react';
import { Card, Button, Image } from '../ui';
import './MoodResult.css';

const MoodResult = ({ moodData, bgColor, onRetry }) => {
  if (!moodData) {
    return (
      <Card variant="result">
        <h2>Error: mood no encontrado</h2>
      </Card>
    );
  }

  return (
    <div 
      className="mood-result"
      style={{
        backgroundColor: bgColor,
        minHeight: '100vh',
        padding: '40px',
        color: '#222',
        transition: 'background-color 0.5s ease',
      }}
    >
      <Card variant="result">
        <h2 className="mood-title">{moodData.title}</h2>
        <p className="mood-description">{moodData.description}</p>
      </Card>

      <Card variant="gallery">
        <div className="gallery-grid">
          {moodData.images.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt={`Mood ${moodData.title} ${index}`}
              className="gallery-img"
              placeholder={`Mood ${index + 1}`}
            />
          ))}
        </div>
      </Card>

      <Button 
        variant="retry" 
        onClick={onRetry}
        className="retry-button"
      >
        🔁 Intentar de nuevo
      </Button>
    </div>
  );
};

export default MoodResult;

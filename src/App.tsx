import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QuizProvider } from "./context/QuizContext";
import StartPage from "./components/StartPage";
import QuestionPage from "./components/QuestionPage";
import ResultPage from "./components/ResultPage";

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom, #cdf5e4 34%, #785e84 34%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <QuizProvider>
        <Router>
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/quiz" element={<QuestionPage />} />
            <Route path="/result" element={<ResultPage />} />
          </Routes>
        </Router>
      </QuizProvider>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StartPage from "./components/StartPage";
import QuestionPage from "./components/QuestionPage";
import ResultPage from "./components/ResultPage";

function App() {
  const [answers, setAnswers] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/quiz" element={<QuestionPage onFinish={setAnswers} />} />
        <Route path="/result" element={<ResultPage answers={answers} />} />
      </Routes>
    </Router>
  );
}

export default App;

import { useState, useEffect } from "react";
import "./App.css";

import questionsData from "./data/questions";
import QuestionList from "./components/QuestionList";
import Filter from "./components/Filter";
import SearchBar from "./components/SearchBar";
import Progress from "./components/Progress";

function App() {
  const [questions] = useState(questionsData);
  const [completed, setCompleted] = useState([]);

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // 🌙 Dark Mode
  const [darkMode, setDarkMode] = useState(false);

  // 🎯 Practice Mode
  const [practiceMode, setPracticeMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // ⏱️ Timer
  const [timeLeft, setTimeLeft] = useState(30);
  const [timeUp, setTimeUp] = useState(false);

  // ⭐ Score
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);

  // ✍️ Answer
  const [userAnswer, setUserAnswer] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);

  // ⏱️ Timer Logic with Warning
  useEffect(() => {
    if (!practiceMode) return;

    if (timeLeft === 0) {
      setTimeUp(true);

      setTimeout(() => {
        setTimeUp(false);
        nextQuestion();
      }, 2000);

      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, practiceMode]);

  const filteredQuestions = questions
    .filter((q) =>
      category === "All" ? true : q.category === category
    )
    .filter((q) =>
      q.question.toLowerCase().includes(search.toLowerCase())
    );

  const nextQuestion = () => {
    setUserAnswer("");
    setShowAnswer(false);
    setTimeLeft(30);

    setCurrentIndex((prev) =>
      prev + 1 < filteredQuestions.length ? prev + 1 : 0
    );
  };

  // 🧠 Answer Check
  const handleSubmit = () => {
    const correct =
      filteredQuestions[currentIndex]?.answer.toLowerCase();

    const isCorrect = userAnswer
      .toLowerCase()
      .includes(correct?.slice(0, 8));

    setAttempted((a) => a + 1);
    if (isCorrect) setScore((s) => s + 1);

    nextQuestion();
  };

  const accuracy =
    attempted > 0 ? ((score / attempted) * 100).toFixed(1) : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: darkMode ? "#121212" : "#f5f5f5",
        color: darkMode ? "#ffffff" : "#000000",
      }}
    >
      <h1>🚀 Interview Prep App</h1>

      {/* 🌙 Dark Mode */}
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      <Progress completed={completed} total={questions.length} />

      <SearchBar search={search} setSearch={setSearch} />
      <Filter setCategory={setCategory} />

      {/* Practice Toggle */}
      <button
        onClick={() => {
          setPracticeMode(!practiceMode);
          setCurrentIndex(0);
          setScore(0);
          setAttempted(0);
          setTimeLeft(30);
        }}
      >
        {practiceMode ? "Exit Practice" : "Start Practice"}
      </button>

      {practiceMode ? (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            borderRadius: "10px",
            backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
            color: darkMode ? "#ffffff" : "#000000",
          }}
        >
          <h3>{filteredQuestions[currentIndex]?.question}</h3>

          {/* ⏱️ Timer */}
          <p style={{ color: "red" }}>⏱️ {timeLeft}s</p>

          {/* ⚠️ Time Up Warning */}
          {timeUp && (
            <p style={{ color: "red", fontWeight: "bold" }}>
              ⚠️ Time's Up!
            </p>
          )}

          {/* Score */}
          <p>
            Score: {score}/{attempted} | {accuracy}%
          </p>

          {/* Input */}
          <input
            disabled={timeUp}
            placeholder="Type your answer..."
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "10px",
              backgroundColor: darkMode ? "#333" : "#fff",
              color: darkMode ? "#fff" : "#000",
            }}
          />

          <button onClick={handleSubmit} style={{ marginTop: "10px" }}>
            Submit
          </button>

          <button
            onClick={() => setShowAnswer(true)}
            style={{ marginLeft: "10px" }}
          >
            Show Answer
          </button>

          {showAnswer && (
            <p style={{ marginTop: "10px" }}>
              {filteredQuestions[currentIndex]?.answer}
            </p>
          )}

          <button onClick={nextQuestion} style={{ marginTop: "10px" }}>
            Skip
          </button>
        </div>
      ) : (
        <QuestionList questions={filteredQuestions} />
      )}
    </div>
  );
}

export default App;

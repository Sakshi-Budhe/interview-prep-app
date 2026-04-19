import { useState } from "react";

export default function QuestionCard({ question, darkMode }) {
  const [show, setShow] = useState(false);

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#2a2a2a" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "10px",
      }}
    >
      <h3>{question.question}</h3>

      <button
        onClick={() => setShow(!show)}
        style={{
          padding: "6px 10px",
          cursor: "pointer",
          marginTop: "5px"
        }}
      >
        {show ? "Hide Answer" : "Show Answer"}
      </button>

      {show && (
        <p style={{ marginTop: "10px" }}>
          {question.answer}
        </p>
      )}
    </div>
  );
}

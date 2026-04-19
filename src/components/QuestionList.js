import QuestionCard from "./QuestionCard";

export default function QuestionList({ questions }) {
  return (
    <div>
      {questions.map((q) => (
        <QuestionCard key={q.id} question={q} />
      ))}
    </div>
  );
}

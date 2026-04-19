export default function Progress({ completed, total }) {
  const percent = (completed.length / total) * 100;

  return (
    <div>
      <p>Progress: {completed.length}/{total}</p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}

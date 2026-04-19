export default function Filter({ setCategory }) {
  return (
    <select className="select" onChange={(e) => setCategory(e.target.value)}>
      <option value="All">All</option>
      <option value="React">React</option>
      <option value="JS">JS</option>
      <option value="HR">HR</option>
    </select>
  );
}

export default function Filter({ setFilter }) {
  return (
    <select onChange={(e) => setFilter(e.target.value)}>
      <option value="all">All</option>
      <option value="low">Low Stock</option>
    </select>
  );
}
export default function SearchBar({ setSearch }) {
  return (
    <input
      placeholder="Search product..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
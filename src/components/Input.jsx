export default function Input() {
  return (
    <div className="search-wrapper">
      <span className="search-icon">
        🔍
      </span>
      <input
        type="text"
        className="search-input"
        placeholder="Search by name or ingredient..."
      />
    </div>
  );
}

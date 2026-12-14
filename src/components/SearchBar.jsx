function SearchBar({ search, sortOrder, onSearchChange, onSortChange }) {
  return (
    <div className="panel">
      <div className="row g-2">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="🔍 Rechercher par nom complet"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="asc">Trier : A → Z</option>
            <option value="desc">Trier : Z → A</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;

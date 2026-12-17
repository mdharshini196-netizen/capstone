import { CATEGORIES } from '../constants.js';

export default function SearchFilter({ search, category, onSearch, onCategory }) {
  return (
    <div className="filters">
      <label className="field grow">
        <span>Search by title</span>
        <input type="search" value={search} placeholder="e.g. Women Helpline" onChange={(e) => onSearch(e.target.value)} />
      </label>
      <label className="field">
        <span>Category</span>
        <select value={category} onChange={(e) => onCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
      </label>
    </div>
  );
}

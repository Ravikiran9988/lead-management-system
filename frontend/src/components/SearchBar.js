import React from 'react';

function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by name, phone or source"
    />
  );
}

export default SearchBar;

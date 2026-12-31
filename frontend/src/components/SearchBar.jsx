
import React from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch, placeholder = "Search..." }) {
  return (
    <div className="search-box">
      <FaSearch />

      <input
        type="text"
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;

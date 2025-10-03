import React, { useState } from "react";
import "./SearchUsers.css";

function SearchUsers({ data }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filterData = data.filter((item) => {
    const filterName = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const filterEmail = item.email
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return filterName || filterEmail;
  });

  return (
    <div className="search-container">
      <input
        placeholder="Search name or email"
        value={searchTerm}
        onChange={handleSearchChange}
        className="search-input"
      />
      <ul className="results-list">
        {filterData.map((item, index) => (
          <li key={index} className="result-item">
            <span className="result-name">{item.name}</span>
            <span className="result-name"> {item.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchUsers;

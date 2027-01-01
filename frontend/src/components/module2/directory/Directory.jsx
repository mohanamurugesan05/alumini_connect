
import React, { useState } from "react";
import "./Directory.css";

function Directory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("");
  const [graduationYear, setGraduationYear] = useState("");

  const handleSearch = (e) => {
  e.preventDefault();
  alert("Directory search will be connected to the backend later.");
};

const handleClear = () => {
  setSearchTerm("");
  setDepartment("");
  setGraduationYear("");
};

  return (
    <div className="directory-page">
      <div className="directory-header">
        <h1>Alumni Directory</h1>
        <p>Discover and connect with alumni from our college.</p>
      </div>

      <section className="directory-search">
        <h2>Find Alumni</h2>

        <form onSubmit={handleSearch}>
          <div className="directory-field">
            <label>Search by Name, Skills or Profession</label>
            <input
              type="text"
              placeholder="Enter name, skills or profession"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="directory-filters">
            <div className="directory-field">
              <label>Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Mathematics">Mathematics</option>
                <option value="English">English</option>
              </select>
            </div>

            <div className="directory-field">
              <label>Graduation Year</label>
              <input
                type="number"
                placeholder="e.g. 2024"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
              />
            </div>
          </div>

          <div className="directory-actions">
  <button type="submit" className="directory-search-button">
    Search Alumni
  </button>

  <button
    type="button"
    className="directory-clear-button"
    onClick={handleClear}
  >
    Clear Filters
  </button>
</div>
        </form>
      </section>

      <section className="directory-results">
        <h2>Alumni Results</h2>
        <p>
          Alumni profiles matching your search will appear here.
        </p>
      </section>
    </div>
  );
}

export default Directory;

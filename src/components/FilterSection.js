import React, { useState } from "react";
import "../styles/filter.css";

const FilterSection = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    carType: "",
    priceRange: "",
    transmission: "",
  });

  const [showFilters, setShowFilters] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  return (
    <div className="filter-section">
      <button
        className="mobile-filter-toggle"
        onClick={() => setShowFilters(!showFilters)}
      >
        {showFilters ? "Hide Filters" : "Show Filters"}
      </button>

      {(showFilters || window.innerWidth > 768) && (
        <form onSubmit={handleSubmit}>
          <div className="filter-group">
            <label>Car Type</label>
            <select name="carType" onChange={handleChange}>
              <option value="">All Types</option>
              <option value="sedan">Sedan</option>
              <option value="suv">SUV</option>
              <option value="hatchback">Hatchback</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Price Range</label>
            <select name="priceRange" onChange={handleChange}>
              <option value="">Any Price</option>
              <option value="0-50">$0 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-150">$100 - $150</option>
              <option value="150+">$150+</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Transmission</label>
            <select name="transmission" onChange={handleChange}>
              <option value="">Any</option>
              <option value="automatic">Automatic</option>
              <option value="manual">Manual</option>
            </select>
          </div>

          <button type="submit" className="filter-btn">
            Apply Filters
          </button>
        </form>
      )}
    </div>
  );
};

export default FilterSection;

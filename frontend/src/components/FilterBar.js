import React from "react";

const FilterBar = ({ month, setMonth, category, setCategory, onExport }) => {
  const categories = [
    "All",
    "Food",
    "Transport",
    "Bills",
    "Salary",
    "Shopping",
    "Other",
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex flex-col md:flex-row gap-4 items-end">
        {/* Month Filter */}
        <div className="flex-1">
          <label className="block text-gray-700 font-semibold mb-2">
            Month
          </label>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex-1">
          <label className="block text-gray-700 font-semibold mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat === "All" ? "" : cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Export Button */}
        <button
          onClick={onExport}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap"
        >
          📥 Export CSV
        </button>
      </div>
    </div>
  );
};

export default FilterBar;

import React from "react";

const SelectFilter = ({ options, selectedValue, onChange }) => {
  return (
    <select
      value={selectedValue}
      onChange={(e) => onChange(e.target.value)}
      className={`text-ms px-3 py-2 bg-[#F7F9FB] py-1 rounded h-10 focus:outline-none cursor-pointer`}
    >
      {options.map((option) => (
        <option key={`option-${option.label}`} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default SelectFilter;

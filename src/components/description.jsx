import React from "react";

const DescriptionInput = ({ value, onChange }) => {
  return (
    <div className="mb-6">
      <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
        Description / Objective
      </label>
      <textarea
        id="description"
        name="description"
        rows="4"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write a brief summary about yourself or your career objective..."
        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      ></textarea>
    </div>
  );
};

export default DescriptionInput;

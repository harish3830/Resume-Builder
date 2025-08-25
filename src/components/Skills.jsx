import React from "react";

const Skills = ({ data, setData }) => {
  const handleChange = (e) => {
    const skillList = e.target.value.split(",").map((s) => s.trim());
    setData({ ...data, skills: skillList });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Skills</h2>
      <input
        placeholder="e.g. React, Tailwind, JavaScript"
        className="w-full mb-2 p-2 border rounded"
        value={data.skills.join(", ")}
        onChange={handleChange}
      />
    </div>
  );
};

export default Skills;

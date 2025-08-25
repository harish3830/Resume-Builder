import React from "react";

const Projects = ({ data, setData }) => {
  const handleChange = (e) => {
    const projectList = e.target.value.split(",").map((p) => p.trim());
    setData({ ...data, projects: projectList });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Projects</h2>
      <input
        placeholder="e.g. Portfolio, Resume Builder"
        className="w-full mb-2 p-2 border rounded"
        value={data.projects.join(", ")}
        onChange={handleChange}
      />
    </div>
  );
};

export default Projects;

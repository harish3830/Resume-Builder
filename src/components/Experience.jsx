import React from "react";

const Experience = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({
      ...data,
      experience: { ...data.experience, [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Experience</h2>
      <input
        name="company"
        placeholder="Company"
        className="w-full mb-2 p-2 border rounded"
        value={data.experience.company}
        onChange={handleChange}
      />
      <input
        name="role"
        placeholder="Role"
        className="w-full mb-2 p-2 border rounded"
        value={data.experience.role}
        onChange={handleChange}
      />
      <input
        name="duration"
        placeholder="Duration"
        className="w-full mb-2 p-2 border rounded"
        value={data.experience.duration}
        onChange={handleChange}
      />
    </div>
  );
};

export default Experience;

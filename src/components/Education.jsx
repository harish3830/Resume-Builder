import React from "react";

const Education = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({
      ...data,
      education: { ...data.education, [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Education</h2>
      <input
        name="degree"
        placeholder="Degree"
        className="w-full mb-2 p-2 border rounded"
        value={data.education.degree}
        onChange={handleChange}
      />
      <input
        name="institution"
        placeholder="Institution"
        className="w-full mb-2 p-2 border rounded"
        value={data.education.institution}
        onChange={handleChange}
      />
      <input
        name="year"
        placeholder="Year"
        className="w-full mb-2 p-2 border rounded"
        value={data.education.year}
        onChange={handleChange}
      />
      <input
        name="highschool"
        placeholder="Higher Education"
        className="w-full mb-2 p-2 border rounded"
        value={data.education.highschool}
        onChange={handleChange}
      />
      <input
        name="Percentage"
        placeholder="HIgher Secondary School %"
        className="w-full mb-2 p-2 border rounded"
        value={data.education.Percentage}
        onChange={handleChange}
      />
      <input
        name="secondary_year"
        placeholder="Year"
        className="w-full mb-2 p-2 border rounded"
        value={data.education.secondary_year}
        onChange={handleChange}
      />
    </div>
  );
};

export default Education;

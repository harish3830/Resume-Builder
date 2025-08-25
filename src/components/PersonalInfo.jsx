import React from "react";

const PersonalInfo = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({
      ...data,
      personalInfo: { ...data.personalInfo, [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Personal Info</h2>
      <input
        name="name"
        placeholder="Full Name"
        className="w-full mb-2 p-2 border rounded"
        value={data.personalInfo.name}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        className="w-full mb-2 p-2 border rounded"
        value={data.personalInfo.email}
        onChange={handleChange}
      />
      <input
        name="phone"
        placeholder="Phone"
        className="w-full mb-2 p-2 border rounded"
        value={data.personalInfo.phone}
        onChange={handleChange}
      />
            <input
        name="github"
        placeholder="github profile url"
        className="w-full mb-2 p-2 border rounded"
        value={data.personalInfo.github}
        onChange={handleChange}
      />
    </div>
  );
};

export default PersonalInfo;

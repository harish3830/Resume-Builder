import React from "react";

const AdditionalInfo = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({
      ...data,
      additional: {
        ...data.additional,
        [e.target.name]: e.target.value,
      },
    });
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Additional Information</h2>

      <div className="mb-2">
        <label className="block text-sm font-medium">Languages</label>
        <input
          type="text"
          name="languages"
          value={data.additional.languages}
          onChange={handleChange}
          placeholder="e.g., English, Hindi, Spanish"
          className="w-full border rounded px-2 py-1"
        />
      </div>

      <div className="mb-2">
        <label className="block text-sm font-medium">Certifications</label>
        <input
          type="text"
          name="certifications"
          value={data.additional.certifications}
          onChange={handleChange}
          placeholder="e.g., AWS Certified, JavaScript Bootcamp"
          className="w-full border rounded px-2 py-1"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Others</label>
        <input
          type="text"
          name="others"
          value={data.additional.others}
          onChange={handleChange}
          placeholder="e.g., Hackathon Winner, Open Source Contributor"
          className="w-full border rounded px-2 py-1"
        />
      </div>
    </div>
  );
};

export default AdditionalInfo;

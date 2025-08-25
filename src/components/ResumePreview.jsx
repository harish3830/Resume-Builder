import React, { forwardRef } from "react";

const ResumePreview = forwardRef(({ data }, ref) => {
  return (
    <div
      ref={ref}
      className="bg-white p-8 rounded-lg shadow-lg text-left max-w-2xl mx-auto border border-gray-200"
    >
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-blue-700">
          {data.personalInfo.name || "Your Name"}
        </h2>
        <div className="mt-2 text-sm text-gray-700">
          <p>{data.personalInfo.email}</p>
          <p>{data.personalInfo.phone}</p>
          <p>{data.personalInfo.github}</p>
        </div>
      </div>
      {data.personalInfo.description && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">
            ABOUT ME
          </h3>
          <p className="text-gray-700 text-justify break-words whitespace-pre-line leading-relaxed">
            {data.personalInfo.description}
          </p>
        </div>
      )}


      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">
          🎓 Education
        </h3>
        <p>
          <strong>{data.education.degree}</strong> -{" "}
          {data.education.institution} ({data.education.year})
        </p>
        <p>
          {data.education.highschool} - {data.education.secondary_year} —{" "}
          <strong>{data.education.Percentage}%</strong>
        </p>
      </div>


      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">
          💼 Experience
        </h3>
        <p>
          <strong>{data.experience.role}</strong> at {data.experience.company} (
          {data.experience.duration})
        </p>
      </div>


      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">
          🧠 Skills
        </h3>
        <ul className="list-disc list-inside pl-2">
          {data.skills.map((skill, index) => (
            <li key={index} className="text-gray-700">
              {skill}
            </li>
          ))}
        </ul>
      </div>


      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2 border-b pb-1">
           Projects
        </h3>
        <ul className="list-disc list-inside pl-2">
          {data.projects.map((project, index) => (
            <li key={index} className="text-gray-700">
              {project}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <h3 className="font-bold">Additional Information</h3>
        {data.additional.languages && (
          <p>
            <strong>Languages:</strong> {data.additional.languages}
          </p>
        )}
        {data.additional.certifications && (
          <p>
            <strong>Certifications:</strong> {data.additional.certifications}
          </p>
        )}
        {data.additional.others && (
          <p>
            <strong>Others:</strong> {data.additional.others}
          </p>
        )}
      </div>
    </div>
  );
});

export default ResumePreview;

import React, { useRef, useState } from "react";
import PersonalInfo from "./components/PersonalInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import DescriptionInput from "./components/description"; 
import AdditionalInfo from "./components/AdditionalInfo";
import ResumePreview from "./components/ResumePreview";
import { useReactToPrint } from "react-to-print";

const App = () => {
  const resumeRef = useRef();

  const [data, setData] = useState({
    personalInfo: {
      name: "",
      email: "",
      phone: "",
      github: "",
      description: "", 
    },
    education: {
      degree: "",
      institution: "",
      year: "",
      highschool: "",
      Percentage: "",
      secondary_year: "",
    },
    experience: {
      company: "",
      role: "",
      duration: "",
    },
    skills: [],
    projects: [],
    additional: {
      languages: "",
      certifications: "",
      others: "",
    },
  });

  const handlePrint = useReactToPrint({
    content: () => resumeRef.current,
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Resume Builder</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <PersonalInfo data={data} setData={setData} />
          <DescriptionInput
            value={data.personalInfo.description}
            onChange={(val) =>
              setData({
                ...data,
                personalInfo: {
                  ...data.personalInfo,
                  description: val,
                },
              })
            }
          />
          <Education data={data} setData={setData} />
          <Experience data={data} setData={setData} />
          <Skills data={data} setData={setData} />
          <Projects data={data} setData={setData} />
          <AdditionalInfo data={data} setData={setData} />

          <button
            onClick={handlePrint}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Download Resume
          </button>
        </div>
        <div>
          <ResumePreview ref={resumeRef} data={data} />
        </div>
      </div>
    </div>
  );
};

export default App;

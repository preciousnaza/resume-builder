import React, { useState } from "react";
import Input from "./Input";
import Liveprevew from "./Liveprevew";
import "../index.css";
import { useEffect } from "react";

const Body = () => {
  const [experiences, setExperiences] = useState([
    { jobTitle: "", company: "", location: "", duration: "", description: "" },
  ]);
  const [schoolName, setSchoolName] = useState("");
  const [schoolCourse, setSchoolCourse] = useState("");
  const [schoolDuration, setSchoolDuration] = useState("");
  const [yourProjects, setyourProjects] = useState([
    { projectName: "", projectDescription: "", projectLink: "" },
  ]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(() => {
    const savedData = localStorage.getItem("resumeData");
    if (savedData) {
      return JSON.parse(savedData);
    } else {
      return {
        fullName: "",
        jobTitle: "",
        email: "",
        phone: "",
        location: "",
        github: "",
        linkedin: "",
        skill: "",
        summary: "",
        language: "",
      };
    }
  });

  //local storage function
  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(formData));
  }, [formData]);

  //ONCHANGE FUNCTION
  const handleChange = (e) => {
    const { value, name } = e.target;

    const updateData = {
      ...formData,
      [name]: value,
    };
    setFormData(updateData);
    validate(updateData);
  };

  //ERROR HANDLER
  const validate = (data) => {
    const newError = {};

    if (!data.fullName.trim()) {
      newError.fullName = "Full name is required";
    }
    if (!data.jobTitle.trim()) {
      newError.jobTitle = "Job title is required";
    }
    if (!data.email.trim()) {
      newError.email = "Email is required";
    } else if (!data.email.includes("@")) {
      newError.email = "Invalid email format";
    }
    if (!data.phone.trim()) {
      newError.phone = "Phone number is required";
    }
    if (!data.location.trim()) {
      newError.location = "Location is required";
    }
    if (!data.summary.trim()) {
      newError.summary = "Summary is required";
    }
    if (!data.language.trim()) {
      newError.language = "Language is required";
    }
    if (!data.skill.trim()) {
      newError.skill = "Skill is required";
    }

    setError(newError);

    return Object.keys(newError).length === 0;
  };

  return (
    <>
      <div className="body bg-blue h-auto">
        <div className="hero-container text-center mt-10 mx-auto mb-20">
          <h2 className="text-5xl font-bold mb-4">Craft Your Perfect Resume</h2>
          <p className="text-lg text-center">
            Create a professional resume in minutes. <br /> Fill in your details
            and watch your resume come to life with our real-time preview.
          </p>
        </div>

        <div className="flex-div">
          <Input
            experiences={experiences}
            setExperiences={setExperiences}
            setSchoolName={setSchoolName}
            schoolName={schoolName}
            setSchoolCourse={setSchoolCourse}
            schoolCourse={schoolCourse}
            setSchoolDuration={setSchoolDuration}
            schoolDuration={schoolDuration}
            yourProjects={yourProjects}
            setyourProjects={setyourProjects}
            formData={formData}
            handleChange={handleChange}
            error={error}
          />

          <Liveprevew
            experiences={experiences}
            schoolName={schoolName}
            schoolCourse={schoolCourse}
            schoolDuration={schoolDuration}
            yourProjects={yourProjects}
            summary={formData.summary}
            formData={formData}
            error={error}
            validate={validate}
          />
        </div>
      </div>
    </>
  );
};

export default Body;

import React, { useState } from "react";
import { FaLanguage, FaUser } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { HiOutlineFolder } from "react-icons/hi";
import { MdDelete } from "react-icons/md";
import { FaBriefcase } from "react-icons/fa";
import "./input.css";

const Input = ({
  experiences,
  setExperiences, 
  setSchoolName,
  schoolName,
  setSchoolCourse,  
  schoolCourse,
  setSchoolDuration,
  schoolDuration,
  yourProjects,
  setyourProjects,
  formData,
  handleChange,
  error
}) => {

  const addProject = () => {
    setyourProjects([...yourProjects, { projectName: "", projectDescription: "", projectLink: "" }]);
  };

  const deleteProject = (index) => {
    setyourProjects(yourProjects.filter((_, i) => i !== index));
  };

  //for experience
  const addExperience = () => {
    setExperiences([...experiences, { jobTitle: "", company: "", location: "", duration: "", description: "" }]);
  };

  const deleteEx = (index) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const updateExperience = (index, field, value) => {
     if (field === "description") {
    value = value.replace(/\. +/g, ".\n");
  }

  setExperiences((prev) =>
    prev.map((exp, i) =>
      i === index ? { ...exp, [field]: value } : exp
    )
  );
  };

  const updateProjects = (index, field, value) => {
    setyourProjects((prev) =>
      prev.map((project, i) => (i === index ? { ...project, [field]: value } : project))
    );
  };




  return (
    <>
      <div className="input-container w-1/2 mx-auto ml-4">
        <div className="personal-info info">
          <div className="personal-infor-header flex gap-3 ml-4">
            <FaUser size={20} color="#0073d5" className="mt-1" />
            <h2 className="text-xl font-semibold">Personal Information</h2>
          </div>

          <div className="personal-details mt-14 ml-4">
            <div className="deatil-sec">
              <p>Full Name</p>
              <input
                type="text"
                placeholder="chinaza precious"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`input ${error.fullName ? "input-error" : ""}`}
              />
              {error.fullName && <span className="error">{error.fullName}</span>}
              
           
            </div>

            <div className="deatil-sec">
              <p>Job Title</p>
              <input
                type="text"
                placeholder="Junior Developer"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                className={`input ${error.jobTitle ? "input-error" : ""}`}
              />
              {error.jobTitle && <span className="error">{error.jobTitle}</span>}
            </div>

            <div className="deatil-sec">
              <p>Email</p>
              <input
                type="Email"
                placeholder="precious@example.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`input ${error.email ? "input-error" : ""}`}
              />
              {error.email && <span className="error">{error.email}</span>}
            </div>

            <div className="deatil-sec">
              <p>Phone Number</p>
              <input
                type="text"
                placeholder="0022245534"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`input ${error.phone ? "input-error" : ""}`}
              />
              {error.phone && <span className="error">{error.phone}</span>}
            </div>

            <div className="deatil-sec">
              <p>Location</p>
              <input
                type="text"
                placeholder="state,country"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`input ${error.location ? "input-error" : ""}`}
              />
              {error.location && <span className="error">{error.location}</span>}
            </div>

            <div className="deatil-sec">
              <p>Github(optional)</p>
              <input
                type="text"
                placeholder="https://github.com/username"
                value={formData.github}
                onChange={handleChange}
                name="github"
              />
            </div>

            <div className="deatil-sec">
              <p>Likedln(optional)</p>
              <input
                type="text"
                placeholder="linkedin url"
                value={formData.linkedin}
                name="linkedin"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="additional-info info">
          <div className="personal-infor-header flex gap-3 ml-4">
            <FaUser size={20} color="#0073d5" className="mt-1" />
            <h2 className="text-xl font-semibold">Professional Summary</h2>
          </div>
          <div className="skill-detail mt-8 ml-4">
            <p className="ml-4">Professional Summary</p>
            <textarea
              name="summary"
              id="summary"
              placeholder="Add any additional......"
              value={formData.summary}
              onChange={handleChange}
              className={`textarea  ${error.summary ? "input-error" : ""}`}
            ></textarea>
            {error.summary && <span className="error">{error.summary}</span>}
          </div>
        </div>

        <div className="info experience-sec">
          <div className="project-header">
            <div className="experience-header flex gap-3 ml-4">
              <FaBriefcase size={20} color="#0073d5" className="mt-1" />
              <h2 className="text-xl font-semibold">Experience</h2>
            </div>
            <div className="button mr-6">
              <button className="add-btn" onClick={addExperience}>
                + Add
              </button>
            </div>
          </div>

          <div className="experience-detail mt-14 mx-4">
            {experiences.map((exp, index) => (
              <div className="project-box" key={index}>
                <p className="add-delete">
                  <span>Position {index + 1}</span>
                  <MdDelete
                    size={20}
                    className="delete-btn"
                    onClick={() => deleteEx(index)}
                  />
                </p>
                <ul className="input-grid">
                  <div className="detail-sec">
                    <p>Job Title</p>
                    <input
                      type="text"
                      placeholder="junior developer"
                      value={exp.jobTitle}
                      onChange={(e) => {
                        updateExperience(index, 'jobTitle', e.target.value);
                       
                      }}
                    />
                  </div>

                  <div className="detail-sec">
                    <p>Company</p>
                    <input
                      type="text"
                      placeholder="technology company inc."
                      value={exp.company}
                      onChange={(e) => {
                        updateExperience(index, 'company', e.target.value);
                       
                      }}
                    />
                  </div>

                
                    <div className="detail-sec">
                    <p>Location</p>
                    <input
                      type="text"
                      placeholder="City, Country"
                      value={exp.location}
                      onChange={(e) => {
                        updateExperience(index, 'location', e.target.value);
                       
                      }}
                    />
                  </div>

                  <div className="detail-sec">
                    <p>Duration</p>
                    <input
                      type="text"
                      placeholder="feb 2020 - jan 2023"
                      value={exp.duration}
                      onChange={(e) => {
                        updateExperience(index, 'duration', e.target.value);
                       
                      }}
                    />
                  </div>
              
                </ul>
                <div className="detail-sec">
                  <p>Description</p>
                  <textarea
                    type="text"
                    placeholder="Describe your responsibility and achievement....."
                    value={exp.description}
                    onChange={(e) => {
                      updateExperience(index, 'description', e.target.value);
                     
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="info skill-sec">
          <div className="skill-header flex gap-3 ml-4">
            <FaStar size={20} color="#0073d5" className="mt-1" />
            <h2 className="text-xl font-semibold">Skills</h2>
          </div>
          <div className="skill-detail mt-14 ml-4">
            <p className="ml-4">
              Your skills{" "}
              <span className="text-[13px]">(separate skills with commas)</span>
            </p>
            <textarea
              id="skill"
              placeholder="Node.js, React, python......"
              value={formData.skill}
              name="skill"
              onChange={handleChange}
              className={`textarea ${error.skill ? "input-error" : ""}`}
            ></textarea>
            {error.skill && <span className="error">{error.skill}</span>}
          </div>
        </div>

        <div className="info education-sec">
          <div className="education-header">
            <div className="education-header flex gap-3 ml-4">
              <FaStar size={20} color="#0073d5" className="mt-1" />
              <h2 className="text-xl font-semibold">Education</h2>
            </div>
          </div>
          <div className="education-details  mt-14 ml-4 mb-2">
            <div className="deatil-sec">
              <p>School Name</p>
              <input type="text" placeholder="Enter your school name " value={schoolName} onChange={(e) => setSchoolName(e.target.value)} />
            </div>
            <div className="deatil-sec">
              <p>Course</p>
              <input type="text" placeholder="Information Technoloy" value={schoolCourse} onChange={(e) => setSchoolCourse(e.target.value)} />
            </div>
            <div className="deatil-sec">
              <p>Duration</p>
              <input type="text" placeholder="jan 2020 - jan 2025" value={schoolDuration} onChange={(e) => setSchoolDuration(e.target.value)} />
            </div>
          </div>
        </div>
        
        <div className="info project-sec">
          <div className="project-header">
            <div className="project-header flex gap-3 ml-4">
              <HiOutlineFolder size={20} color="#0073d5" className="mt-1" />
              <h2 className="text-xl font-semibold">Projects</h2>
            </div>
            <div className="button mr-6">
              <button className="add-btn" onClick={addProject}>
                + Add
              </button>
            </div>
          </div>

          <div className="project-detail mt-14 mx-4">
            {yourProjects.map((project, index) => (
              <div key={index} className="project-box">
                <p className="add-delete">
                  <span>Project {index + 1}</span>
                  <MdDelete
                    size={20}
                    className="delete-btn"
                    onClick={() => deleteProject(index)}
                  />
                </p>
                <ul className="input-grid">
                  <div className="detail-sec">
                    <p>Project Title</p>
                    <input type="text" placeholder="Project Name" value={project.projectName} onChange={(e)=>{
                      updateProjects(index, 'projectName', e.target.value)
                    }} />
                  </div>

                  <div className="detail-sec">
                    <p>Project Link</p>
                    <input type="text" placeholder="Project Link" value={project.projectLink} onChange={(e)=>{
                      updateProjects(index, 'projectLink', e.target.value)
                    }} />
                  </div>

                  <div className="detail-sec">
                    <p>Project Description</p>
                    <textarea type="text" placeholder="Project Description" value={project.projectDescription} onChange={(e)=>{
                      updateProjects(index, 'projectDescription', e.target.value)
                    }} />
                  </div>
                </ul>
              </div>
            ))}
          </div>
        </div>

          <div className="info language-sec">
          <div className="skill-header flex gap-3 ml-4">
            <FaStar size={20} color="#0073d5" className="mt-1" />
            <h2 className="text-xl font-semibold">Language</h2>
          </div>
          <div className="skill-detail mt-8 ml-4">
            <p className="ml-4">
              Language
              <span className="text-[13px]">(separate each languages with commas)</span>
            </p>
            <textarea
              name="language"
              id="language"
              placeholder="English, igbo......"
              value={formData.language}
              onChange={handleChange}
              className={`textarea ${error.language ? "input-error" : ""}`}
            ></textarea>
            {error.language && <span className="error">{error.language}</span> }
          </div>
        </div>

      </div>
    </>
  );
};

export default Input;

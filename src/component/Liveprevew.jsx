import React, { useState } from "react";
import "./preview.css";
import { MdEmail } from "react-icons/md";
import { MdPhone } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FiCalendar } from "react-icons/fi";
import html2pdf from "html2pdf.js";


const Liveprevew = ({
  experiences,
  schoolName,
  schoolCourse,
  schoolDuration,
  yourProjects,
  summary,
  formData,
  validate,
}) => {

  const [download,setDownload] = useState(false)
  const getPdfOptions = () => ({
    margin: 0,
    filename: "My_Resume.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: {
      scale: 2,
      onclone: (clonedDoc) => {
        clonedDoc.querySelectorAll("style").forEach((styleEl) => {
          styleEl.textContent = styleEl.textContent.replace(/oklch\([^)]+\)/g, "#000000");
        });

        clonedDoc.querySelectorAll("*").forEach((el) => {
          if (el.style && el.style.cssText.includes("oklch")) {
            el.style.cssText = el.style.cssText.replace(/oklch\([^)]+\)/g, "#000000");
          }
        });

        const style = clonedDoc.createElement("style");
        style.textContent = `
        html, body { margin: 0 !important; padding: 0 !important; }
        .preview-box { box-shadow: none !important; border: none !important; background: #ffffff !important; padding: 18px !important; }
        .preview-main { padding: 0 !important; }
        .preview-box * { color: #000000; background-color: transparent !important; }
        .preview-header span, .border-bm { background-color: #000000 !important; color: #ffffff !important; }
         a{ color: #2563eb !important; text-decoration: underline !important; }
        .flex-opt p{margin-bottom: 15px; color: #000000;}
        .des-cm{margin-top: -16px;}
        .contact-sec {grid-template-columns: repeat(3,1fr);}
      `;
        clonedDoc.head.appendChild(style);
      },
    },
    // pagebreak: {
    //   mode: ["css", "legacy"],
    //   after: ".page-break",
    // },
    jsPDF: {
      unit: "in",
      format: "a4",
      orientation: "portrait",
    },
  });

  const handlePreview = () => {
    const element = document.getElementById("resume-preview");

    if (!element) {
      alert("Resume not found!");
      return;
    }

    html2pdf().set(getPdfOptions()).from(element).output("dataurlnewwindow");
  };

  const handleDownload =async () => {
    const element = document.getElementById("resume-preview");
    const isvalid = validate(formData);

    if (!isvalid) {
      alert("Please fix the errors in the form before downloading.");
      return;
    }

     setDownload(true);
     try {
          await html2pdf().set(getPdfOptions()).from(element).save();
     } catch (error) {
          alert("An error occurred while generating the PDF. Please try again.");
     } finally {
          setDownload(false);
     }
  
  };

  return (
    <>
      <div className="live-preview w-1/2 mx-auto ml-7">

        <div className="preview-header">
          <h3 className="text-lg font-semibold">Live Preview</h3>
          <span className="text-sm w-20 h-6">Real time</span>
        </div>


        <div className="preview-box"  id="resume-preview">
          <div className="preview-main mx-3">

            <div className="personal-fill mb-8">
              <div className="name-sec">
                <h2 className="text-3xl font-bold capitalize">{formData.fullName}</h2>
                <p className="text-lg font-semibold capitalize">{formData.jobTitle}</p>
              </div>
              <div className="contact-sec mt-3">
                {formData.email && (
                  <span className="flex-opt">
                    <MdEmail size={15} color="#9a9c9e" className="icon" />
                    <p>{formData.email}</p>
                  </span>
                )}

                {formData.phone && (
                  <span className="flex-opt">
                    <MdPhone size={15} color="#9a9c9e" className="icon" />
                    <p>{formData.phone}</p>
                  </span>
                )}

                {formData.location && (
                  <span className="flex-opt capitalize">
                    <MdLocationOn size={15} color="#9a9c9e" className="icon" />
                    <p>{formData.location}</p>
                  </span>
                )}

                {formData.github && (
                  <span className="flex-opt">
                    <FaGithub size={15} color="#9a9c9e" className="icon" />
                    <p>
                      <a
                        href={formData.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {formData.github}
                      </a>
                    </p>
                  </span>
                )}

                {formData.linkedin && (
                  <span className="flex-opt">
                    <FaLinkedin size={15} color="#9a9c9e" className="icon" />
                    <p>
                      <a
                        href={formData.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {formData.linkedin}
                      </a>
                    </p>
                  </span>
                )}
              </div>
            </div>

            <div className="two-layer">
              <div className="first-layer w-[60%]">
                {summary && (
                  <div className="summary-fill mb-8">
                    <div className="hd">
                      <h3 className="text-xl font-semibold">
                        Professional Summary
                      </h3>
                      <span className="border-bm"></span>
                    </div>
                    <div className="summary-preview">
                      <p>{summary}</p>
                    </div>
                  </div>
                )}

                {experiences.some(
                  (exp) =>
                    exp.jobTitle ||
                    exp.company ||
                    exp.location ||
                    exp.duration ||
                    exp.description,
                ) && (
                  <div className="experience-fill mb-8">
                    <div className="hd">
                      <h3 className="text-xl font-semibold">Work Experience</h3>
                      <span className="border-bm mb-3"></span>
                    </div>
                    <div className="experience-preview">
                      {experiences.map(
                        (exp, index) =>
                          (exp.jobTitle ||
                            exp.company ||
                            exp.location ||
                            exp.duration ||
                            exp.description) && (
                            <div className="experience-bx" key={index}>
                              <h4 className="text-lg font-semibold capitalize">
                                {exp.jobTitle}
                              </h4>
                              <p className="company">{exp.company}</p>
                              <div className="toge-flex exp-flex flex">
                                {exp.location && (
                                  <span className="flex-opt mr-8">
                                    <MdLocationOn
                                      size={15}
                                      color="#9a9c9e"
                                      className="icon"
                                    />

                                    <p> {exp.location}</p>
                                  </span>
                                )}
                                {exp.duration && (
                                  <span className="flex-opt capitalize">
                                    <FiCalendar
                                      size={15}
                                      color="#9a9c9e"
                                      className="mr-1"
                                    />
                                    <p> {exp.duration}</p>
                                  </span>
                                )}
                              </div>
                              <p className="des-cm mb-5">
                                {exp.description
                                  .split(".")
                                  .map((item) => item.trim())
                                  .filter((item) => item !== "")
                                  .map((item, i) => (
                                    <li key={i} className="list-exp ml-5">
                                      {item}.
                                    </li>
                                  ))}
                              </p>
                            </div>
                          ),
                      )}
                    </div>
                  </div>
                )}

                {yourProjects.some(
                  (proj) =>
                    proj.projectName ||
                    proj.projectDescription ||
                    proj.projectLink,
                ) && (
                  <div className="project-preview mb-8">
                    <div className="hd">
                      <h3 className="text-xl font-semibold">Projects</h3>
                      <span className="border-bm mb-3"></span>
                    </div>
                    <div className="project-dt">
                      {yourProjects.map(
                        (project, index) =>
                          (project.projectName ||
                            project.projectLink ||
                            project.projectDescription) && (
                            <div key={index} className="project-item">
                              <h4 className="text-lg font-semibold capitalize">
                                {project.projectName}
                              </h4>
                              <a
                                className="text-md link"
                                href={project.projectLink}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {project.projectLink}
                              </a>
                              <p className="text-md">
                                {project.projectDescription}
                              </p>
                            </div>
                          ),
                      )}
                    </div>
                  </div>
                )}
              </div>


              <div className="second-layer w-[30%]">
                {formData.skill && (
                  <div className="skill-preview mb-8">
                    <div className="hd">
                      <h3 className="text-xl font-semibold">skill</h3>
                      <span className="border-bm mb-3"></span>
                    </div>
                    <div className="skill-input ">
                      <ul>
                        {formData.skill.split(",").map((item, i) => (
                          <li key={i} className=" capitalize">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {(schoolName || schoolCourse || schoolDuration) && (
                  <div className="education-preview mb-8">
                    <div className="hd">
                      <h3 className="text-xl font-semibold">Education</h3>
                      <span className="border-bm mb-3"></span>
                    </div>
                    <div className="edu-detail capitalize">
                      <h4 className=" text-[15px] font-semibold">
                        {schoolName}
                      </h4>
                      <p className="text-md">{schoolCourse}</p>
                      {schoolDuration && (
                        <span className="text-sm flex-opt">
                          <FiCalendar
                            size={15}
                            color="#9a9c9e"
                            className="mr-1"
                          />
                          <p> {schoolDuration}</p>
                        </span>
                      )}
                    </div>
                  </div>
                )}
                {formData.language && (
                  <div className="language">
                    <div className="hd">
                      <h3 className="text-xl font-semibold">Language</h3>
                      <span className="border-bm mb-3"></span>
                    </div>
                    <div className="language-input">
                      <ul>
                        {formData.language.split(",").map((item, i) => (
                          <li key={i} className="capitalize">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
        

        <div className="flex gap-3 mt-5 mb-10">
          <button
            onClick={handlePreview}
            className="preview-button bg-slate-700 text-white rounded px-4 py-2"
          >
            Preview PDF
          </button>

          <button
            onClick={handleDownload}
            // disabled={Object.keys(error).length > 0}
            className="download bg-blue-500 text-white rounded px-4 py-2"
          >
            {download ? "Downloading..." : "Download Resume"}
          </button>
        </div>

      </div>
    </>
  );
};

export default Liveprevew;

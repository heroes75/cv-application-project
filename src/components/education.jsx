import { Fragment, useState } from "react";

const educationInitialState = [{
  schoolName: "",
  titleOfStudy: "Certification Développeur Web Full Stack",
  startOfStudy: `${new Date().getFullYear()}-${
    (new Date().getMonth() + 1 < 10 ? "0" : "") + (new Date().getMonth() + 1)
  }-${new Date().getDate()}`,
  endOfStudy: "2026-09-09",
  key: "educ-0",
  section: "education",
}];
export default function Education({
  mode,
  //inputs,
  // handleSchoolName,
  // handleTitleOfStudy,
  // handleStartOfStudy,
  // handleEndOfStudy,
  // handleRemoveSection,
  // addNewSection,
}) {
  const [inputs, setInput] = useState(educationInitialState);
  const educationOnly = inputs
    .filter((el) => el.section === "education")
    .map((el) => el.key);
  let nextIdOfEducation = educationOnly.length;
  function handleSchoolName(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, schoolName: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handleTitleOfStudy(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, titleOfStudy: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handleStartOfStudy(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, startOfStudy: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handleEndOfStudy(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, endOfStudy: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handleRemoveSection(key) {
    setInput(inputs.filter((el) => el.key !== key));
  }
  function addEducationSection() {
    setInput([
      ...inputs,
      {
        schoolName: "",
        titleOfStudy: "",
        startOfStudy: `${new Date().getFullYear()}-${
          (new Date().getMonth() + 1 < 10 ? "0" : "") +
          (new Date().getMonth() + 1)
        }-${new Date().getDate()}`,
        endOfStudy: "2026-09-09",
        key: "educ-" + nextIdOfEducation++,
        section: "education",
      },
    ]);
  }
  if (mode === "preview") {
    return (
      <article>
        <h2>Formations et diplomes</h2>
        <ul>
          {inputs.map((el) => (
            <li key={el.key} className="exp">
              <span className="periode">
                {el.startOfStudy.slice(5, 7)}-{el.startOfStudy.slice(0, 4)} -{" "}
                {el.endOfStudy.slice(5, 7)}-{el.endOfStudy.slice(0, 4)}
              </span>
              <span className="desc">
                {el.titleOfStudy}, <span>{el.schoolName}</span>
              </span>
            </li>
          ))}
        </ul>
      </article>
    );
  } else if (mode === "input") {
    return (
      <fieldset className="education-section">
        <legend>Education Section</legend>
        {inputs.map((el) => (
          <Fragment key={el.key}>
            <div className="input-profile">
              <label htmlFor="school-name">School name</label>
              <input
                value={el.schoolName}
                onChange={(e) => handleSchoolName(e, el.key)}
                type="text"
                name="school-name"
                id="school-name"
              />
            </div>
            <div className="input-profile">
              <label htmlFor="title-of-study">Title of study</label>
              <input
                value={el.titleOfStudy}
                onChange={(e) => handleTitleOfStudy(e, el.key)}
                type="text"
                name="title-of-study"
                id="title-of-study"
              />
            </div>
            <div className="input-profile">
              <label htmlFor="start-date">Start date of study</label>
              <input
                value={el.startOfStudy}
                onChange={(e) => handleStartOfStudy(e, el.key)}
                type="date"
                name="start-date"
                id="start-date"
              />
            </div>
            <div className="input-profile">
              <label htmlFor="end-date">End date of study</label>
              <input
                value={el.endOfStudy}
                onChange={(e) => handleEndOfStudy(e, el.key)}
                type="date"
                name="end-date"
                id="end-date"
              />
            </div>
            <button onClick={() => handleRemoveSection(el.key)}>remove</button>
          </Fragment>
        ))}
        <button onClick={() => addEducationSection()}>ADD</button>
      </fieldset>
    );
  }
}

import { Fragment, useState } from "react";

const experienceInitialState = [
  {
    companyName: "",
    positionTitle: "",
    mainResponsibility: "",
    startOfJob: `${new Date().getFullYear()}-${
      (new Date().getMonth() + 1 < 10 ? "0" : "") + (new Date().getMonth() + 1)
    }-${new Date().getDate()}`,
    endOfJob: "2026-09-09",
    key: "exp-0",
    section: "experience",
  },
];

export default function Experience({ mode }) {
  const [inputs, setInput] = useState(experienceInitialState);
  const experienceOnly = inputs
    .filter((el) => el.section === "experience")
    .map((el) => el.key);
  let nextIdOfExperience = experienceOnly.length;

  function handleRemoveSection(key) {
    setInput(inputs.filter((el) => el.key !== key));
  }

  function addExperienceSection() {
    setInput([
      ...inputs,
      {
        companyName: "",
        positionTitle: "",
        mainResponsibility: "",
        startOfJob: `${new Date().getFullYear()}-${
          (new Date().getMonth() + 1 < 10 ? "0" : "") +
          (new Date().getMonth() + 1)
        }-${new Date().getDate()}`,
        endOfJob: "2026-09-09",
        key: "exp-" + nextIdOfExperience,
        section: "experience",
      },
    ]);
  }
  function handleStartOfJob(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, startOfJob: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handleEndOfJob(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, endOfJob: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handleMainResponsibility(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, mainResponsibility: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handlePositionTitle(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, positionTitle: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  function handleCompanyName(e, key) {
    setInput(
      inputs.map((el) => {
        if (el.key === key) {
          return { ...el, companyName: e.target.value };
        } else {
          return el;
        }
      })
    );
  }
  if (mode === "preview") {
    return (
      <article>
        <h2>Expérience</h2>
        <ul className="top10">
          {inputs.map((el) => (
            <Fragment key={el.key}>
              <li className="exp">
                <span className="periode">
                  {el.startOfJob.slice(5, 7)}-{el.endOfJob.slice(0, 4)} -{" "}
                  {el.endOfJob.slice(5, 7)}-{el.startOfJob.slice(0, 4)}
                </span>
                <span className="desc">
                  <strong>{el.positionTitle}</strong>
                  <br />
                  <span>{el.companyName}</span>
                  <br />
                  <span>{el.mainResponsibility}</span>
                </span>
              </li>
            </Fragment>
          ))}
        </ul>
      </article>
    );
  } else if (mode === "input") {
    return (
      <fieldset className="experience-section">
        <legend>Experience Section</legend>
        {inputs.map((el) => (
          <Fragment key={el.key}>
            <div className="input-profile">
              <label htmlFor="company-name">Company name</label>
              <input
                value={el.companyName}
                onChange={(e) => handleCompanyName(e, el.key)}
                type="text"
                name="company-name"
                id="company-name"
              />
            </div>
            <div className="input-profile">
              <label htmlFor="position-title">Position title</label>
              <input
                onChange={(e) => handlePositionTitle(e, el.key)}
                value={el.positionTitle}
                type="text"
                name="position-title"
                id="position-title"
              />
            </div>
            <div className="input-profile">
              <label htmlFor="main-responsibility">Main responsibility</label>
              <textarea
                onChange={(e) => handleMainResponsibility(e, el.key)}
                name="main-responsibility"
                id="main-responsibility"
                value={el.mainResponsibility}
              />
            </div>
            <div className="input-profile">
              <label htmlFor="start-job">Start of Job</label>
              <input
                onChange={(e) => handleStartOfJob(e, el.key)}
                value={el.startOfJob}
                type="date"
                name="start-job"
                id="start-job"
              />
            </div>
            <div className="input-profile">
              <label htmlFor="end-job">End of Job</label>
              <input
                onChange={(e) => handleEndOfJob(e, el.key)}
                value={el.endOfJob}
                type="date"
                name="end-job"
                id="end-job"
              />
            </div>
            <button onClick={() => handleRemoveSection(el.key)}>remove</button>
          </Fragment>
        ))}
        <button onClick={() => addExperienceSection()}>ADD</button>
      </fieldset>
    );
  }
}

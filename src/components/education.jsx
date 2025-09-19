import { Fragment } from "react";

export default function Education({
  mode,
  inputs,
  handleSchoolName,
  handleTitleOfStudy,
  handleStartOfStudy,
  handleEndOfStudy,
  handleRemoveOfEducationSection,
  addNewSection,
}) {
  if (mode === "preview") {
    return (
      <article>
        <h2>Formations et diplomes</h2>
        <ul>
          {inputs.map((el) => (
            <li key={el.key} className="exp">
              <span className="periode">
                {el.startOfStudy[5] +
                  el.startOfStudy[6] +
                  "-" +
                  el.startOfStudy[2] +
                  el.startOfStudy[3]}{" "}
                -{" "}
                {el.endOfStudy[5] +
                  el.endOfStudy[6] +
                  "-" +
                  el.endOfStudy[2] +
                  el.endOfStudy[3]}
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
      <>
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
            <button onClick={() => handleRemoveOfEducationSection(el.key)}>
              remove
            </button>
          </Fragment>
        ))}
        <button onClick={addNewSection}>ADD</button>
      </>
    );
  }
}

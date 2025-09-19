import { Fragment } from "react";

export default function Experience({ mode, handleCompanyName, inputs }) {
  if (mode === "preview") {
    return (
      <article>
        <h2>Expérience</h2>
        <ul class="top10">
          {inputs.map((el) => (
            <Fragment key={el.key}>
                <li class="exp">
            <span class="periode">2016 - 2024</span>
            <span class="desc">
              <strong>Développeur Web Senior</strong>
              <br />
              <span>{el.companyName}</span>
            </span>
          </li>
            </Fragment>
          ))}
          
        </ul>
      </article>
    );
  } else if (mode === "input") {
    return (
      <div>
        {inputs.map((el) => (
          <Fragment key={el.key}>
            <div className="input-profile">
              <label htmlFor="company-name">Company name</label>
              <input value={el.companyName} onChange={(e) => handleCompanyName(e, el.key)} type="text" name="company-name" id="company-name" />
            </div>
            <div className="input-profile">
              <label htmlFor="position-title">Position title</label>
              <input type="text" name="position-title" id="position-title" />
            </div>
            <div className="input-profile">
              <label htmlFor="main-responsibility">Main responsibility</label>
              <textarea
                type="text"
                name="main-responsibility"
                id="main-responsibility"
              />
            </div>
            <div className="input-profile">
              <label htmlFor="start-job">Start of Job</label>
              <input type="date" name="start-job" id="start-job" />
            </div>
            <div className="input-profile">
              <label htmlFor="end-job">End of Job</label>
              <input type="date" name="end-job" id="end-job" />
            </div>
          </Fragment>
        ))}
      </div>
    );
  }
}

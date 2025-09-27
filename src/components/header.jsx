import { useState } from "react";

const headerState = {
  firstName: "",
  lastName: "",
  phone: "",
  mail: "",
  address: "",
};

export default function Header({ mode }) {
  const [inputs, setInput] = useState(headerState);

  function handleFirstName(e) {
    setInput({ ...inputs, firstName: e.target.value });
  }

  function handleLastName(e) {
    setInput({ ...inputs, lastName: e.target.value });
  }

  function handleAddress(e) {
    setInput({ ...inputs, address: e.target.value });
  }

  function handlePhone(e) {
    setInput({ ...inputs, phone: e.target.value });
  }

  function handleMail(e) {
    setInput({ ...inputs, mail: e.target.value });
  }

  if (mode === "preview") {
    return (
      <header>
        <ul className="container">
          <li>
            <h1>
              <span id="prenom">{inputs.lastName}</span>
              <span id="nom">{inputs.firstName}</span>
            </h1>
          </li>
          <li>
            <strong>Adress</strong>
            {inputs.address}
          </li>
          <li>
            <strong>Phone</strong>
            {inputs.phone}
          </li>
          <li>
            <strong>Mail</strong>
            {inputs.mail}
          </li>
        </ul>
      </header>
    );
  } else if (mode === "input") {
    return (
      <fieldset className="profile-section">
        <legend>Profile Section</legend>
        <div className="input-profile">
          <label htmlFor="firstName">first Name</label>
          <input
            onChange={(e) => handleFirstName(e)}
            value={inputs.firstName}
            className="firstName"
            id="firstName"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="lastName">last Name</label>
          <input
            onChange={(e) => handleLastName(e)}
            value={inputs.lastName}
            className="lastName"
            id="lastName"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="address">address</label>
          <input
            onChange={(e) => handleAddress(e)}
            value={inputs.address}
            className="address"
            id="address"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="phone">phone</label>
          <input
            onChange={(e) => handlePhone(e)}
            value={inputs.phone}
            className="phone"
            id="phone"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="mail">mail</label>
          <input
            onChange={(e) => handleMail(e)}
            value={inputs.mail}
            className="mail"
            id="mail"
            type="text"
          />
        </div>
      </fieldset>
    );
  }
}

export default function Header({
  mode,
  firstName,
  lastName,
  address,
  phone,
  mail,
  handleFirstName,
  handleLastName,
  handleAddress,
  handlePhone,
  handleMail,
}) {
  if (mode === "preview") {
    return (
      <header>
        <ul className="container">
          <li>
            <h1>
              <span id="prenom">{lastName}</span>
              <span id="nom">{firstName}</span>
            </h1>
          </li>
          <li>
            <strong>Adress</strong>
            {address}
          </li>
          <li>
            <strong>Phone</strong>
            {phone}
          </li>
          <li>
            <strong>Mail</strong>
            {mail}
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
            value={firstName}
            className="firstName"
            id="firstName"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="lastName">last Name</label>
          <input
            onChange={(e) => handleLastName(e)}
            value={lastName}
            className="lastName"
            id="lastName"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="address">address</label>
          <input
            onChange={(e) => handleAddress(e)}
            value={address}
            className="address"
            id="address"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="phone">phone</label>
          <input
            onChange={(e) => handlePhone(e)}
            value={phone}
            className="phone"
            id="phone"
            type="text"
          />
        </div>
        <div className="input-profile">
          <label htmlFor="mail">mail</label>
          <input
            onChange={(e) => handleMail(e)}
            value={mail}
            className="mail"
            id="mail"
            type="text"
          />
        </div>
      </fieldset>
    );
  }
}

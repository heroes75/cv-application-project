import { useState } from "react";
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import "./App.css";
import Header from "./components/header";
import Education from "./components/education";

const initialState = [
  { 
    firstName: "", 
    lastName: "", 
    phone: "", 
    mail: "", 
    address: "" 
  },
  {
    schoolName: "",
    titleOfStudy: "Certification Développeur Web Full Stack",
    startOfStudy: new Date(),
    endOfStudy: new Date(),
    key: "edu1",
    section: "education",
  },
];

function App() {
  const [inputs, setInput] = useState(initialState);
  const [mode, setMode] = useState("input");
  function handleFirstName(e) {
    const copyOfInputs = [...inputs];
    const profile = copyOfInputs[0];
    profile.firstName = e.target.value;
    setInput(copyOfInputs);
  }

  function handleSchoolName(e, key) {
    const copyOfInputs = inputs
    const target = copyOfInputs.filter(el => el.key === key)
    console.log(target[0].schoolName);
    target[0].schoolName = e.target.value
    console.log(target[0].schoolName);
    setInput(copyOfInputs)
  }
  function handleLastName(e) {
    const copyOfInputs = [...inputs];
    const profile = copyOfInputs[0];
    profile.lastName = e.target.value;
    setInput(copyOfInputs);
  }

  function handleAddress(e) {
    const copyOfInputs = [...inputs];
    const profile = copyOfInputs[0];
    profile.address = e.target.value;
    setInput(copyOfInputs);
  }

  function handlePhone(e) {
    const copyOfInputs = [...inputs];
    const profile = copyOfInputs[0];
    profile.phone = e.target.value;
    setInput(copyOfInputs);
  }
  function handleMail(e) {
    const copyOfInputs = [...inputs];
    const profile = copyOfInputs[0];
    profile.mail = e.target.value;
    setInput(copyOfInputs);
  }

  const educationOnly = inputs.filter(el => el.section === "education")
  return (
    <>
      <Header
        handleFirstName={handleFirstName}
        handleLastName={handleLastName}
        handleAddress={handleAddress}
        handlePhone={handlePhone}
        handleMail={handleMail}
        mode={mode}
        firstName={inputs[0].firstName}
        lastName={inputs[0].lastName}
        phone={inputs[0].phone}
        mail={inputs[0].mail}
        address={inputs[0].address}
      />
      <main>
        <Education handleSchoolName={handleSchoolName} mode={mode} inputs={educationOnly} />
      </main>
      <button onClick={() => setMode(mode === "input" ? "preview" : "input")}>
        {mode === "input" ? "Submit" : "Edit"}
      </button>
    </>
  );
}

export default App;

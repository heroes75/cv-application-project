import { useState } from "react";
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import "./App.css";
import Header from "./components/header";
import Education from "./components/education";
import Experience from "./components/experience";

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
    startOfStudy: `${new Date().getFullYear()}-${(new Date().getMonth() + 1 < 10 ? "0" : "") + (new Date().getMonth() + 1)}-${new Date().getDate()}`,
    endOfStudy: new Date(),
    key: "educ-0",
    section: "education",
  },
  {
    companyName: "",
    positionTitle: "",
    mainResponsibility: "",
    startOfJob: `${new Date().getFullYear()}-${(new Date().getMonth() + 1 < 10 ? "0" : "") + (new Date().getMonth() + 1)}-${new Date().getDate()}`,
    endOfJob: new Date(),
    key: "exp-0",
    section: "experience",
  },
];

function App() {
  const [inputs, setInput] = useState(initialState);
  const [mode, setMode] = useState("input");
  const educationOnly = inputs.filter(el => el.section === "education")
  const experiencenOnly = inputs.filter(el => el.section === "experience")
  let nextIdOfEducation = educationOnly.length
  
  function handleMainResponsibility(e, key) {
      console.log(e.target.value);
    setInput(inputs.map(el => {
      if(el.key === key) {
        return {...el, mainResponsibility: e.target.value}
      } else {
        return el
      }
    }))
  }
  function handlePositionTitle(e, key) {
    setInput(inputs.map(el => {
      
      if(el.key === key) {
        return {...el, positionTitle: e.target.value}
      } else {
        return el
      }
    }))
  }
  function handleCompanyName(e, key) {
    setInput(inputs.map(el => {
      if(el.key === key) {
        return {...el, companyName: e.target.value}
      } else {
        return el
      }
    }))
  }
  function handleSchoolName(e, key) {
    setInput(inputs.map(el => {
      if(el.key === key) {
        return {...el, schoolName: e.target.value}
      } else {
        return el
      }
    }))
  }
  function handleTitleOfStudy(e, key) {
    setInput(inputs.map(el => {
      if(el.key === key) {
        return {...el, titleOfStudy: e.target.value}
      } else {
        return el
      }
    }))
  }
  function handleStartOfStudy(e, key) {
    setInput(inputs.map(el => {
      if(el.key === key) {
        return {...el, startOfStudy: e.target.value}
      } else {
        return el
      }
    }))
  }
  function handleEndOfStudy(e, key) {
    setInput(inputs.map(el => {
      if(el.key === key) {
        return {...el, endOfStudy: e.target.value}
      } else {
        return el
      }
    }))
  }
  function handleRemoveOfEducationSection(key) {
    setInput(inputs.filter(el => el.key !== key))
  }
  function addEducationSection() {
    setInput([...inputs, {
    schoolName: "",
    titleOfStudy: "",
    startOfStudy: `${new Date().getFullYear()}-${(new Date().getMonth() + 1 < 10 ? "0" : "") + (new Date().getMonth() + 1)}-${new Date().getDate()}`,
    endOfStudy: new Date(),
    key: "educ-" + nextIdOfEducation++,
    section: "education",
  }])
  }

  function handleFirstName(e) {
    const copyOfInputs = [...inputs];
    const profile = copyOfInputs[0];
    profile.firstName = e.target.value;
    setInput(copyOfInputs);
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
        <Education addNewSection={addEducationSection} handleRemoveOfEducationSection={handleRemoveOfEducationSection} handleEndOfStudy={handleEndOfStudy} handleStartOfStudy={handleStartOfStudy} handleTitleOfStudy={handleTitleOfStudy} handleSchoolName={handleSchoolName} mode={mode} inputs={educationOnly} />
        <Experience handleMainResponsibility={handleMainResponsibility} handlePositionTitle={handlePositionTitle} inputs={experiencenOnly} handleCompanyName={handleCompanyName} mode={mode}/>
      </main>
      <button onClick={() => setMode(mode === "input" ? "preview" : "input")}>
        {mode === "input" ? "Submit" : "Edit"}
      </button>
    </>
  );
}

export default App;

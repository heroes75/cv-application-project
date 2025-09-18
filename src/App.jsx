import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header'

function App() {
  const [inputs, setInput] = useState([{firstName: "", lastName: "", phone: "", mail: "", address: ""}]);
  const [mode, setMode] = useState("input");
  function handleFirstName(e) {
    const copyOfInputs = [...inputs]
    const profile = copyOfInputs[0];
    profile.firstName = e.target.value
    setInput(copyOfInputs)
    
  }

  function handleLastName(e) {
    const copyOfInputs = [...inputs]
    const profile = copyOfInputs[0];
    profile.lastName = e.target.value
    setInput(copyOfInputs)
  }

  function handleAddress(e) {
    const copyOfInputs = [...inputs]
    const profile = copyOfInputs[0];
    profile.address = e.target.value
    setInput(copyOfInputs)
  }

  function handlePhone(e) {
    const copyOfInputs = [...inputs]
    const profile = copyOfInputs[0];
    profile.phone = e.target.value
    setInput(copyOfInputs)
  }
  function handleMail(e) {
    const copyOfInputs = [...inputs]
    const profile = copyOfInputs[0];
    profile.mail = e.target.value
    setInput(copyOfInputs)
  }

  return (
    <>
     <Header handleFirstName={handleFirstName} handleLastName={handleLastName} handleAddress={handleAddress} handlePhone={handlePhone} handleMail={handleMail} mode={mode} firstName={inputs[0].firstName} lastName={inputs[0].lastName} phone={inputs[0].phone} mail={inputs[0].mail} address={inputs[0].address}/>
     <button onClick={() => setMode(mode === "input" ? "preview" : "input")}>{mode === "input" ? "Submit" : "Edit"}</button>
    </>
  )
}

export default App

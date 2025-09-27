import { useState } from "react";
import "./App.css";
import Header from "./components/header";
import Education from "./components/education";
import Experience from "./components/experience";


function App() {
   const [mode, setMode] = useState("input");
  return (
    <>
      <Header
        mode={mode}
      />
      <main style={{display: mode === "input" ? "flex" : "grid", justifyContent: "center"}} className="container">
        {mode === "preview" && <aside></aside>}
        <section>
          <div className="container">
            <Education
              mode={mode}
            />
            <Experience
              mode={mode}
            />
          </div>
        </section>
      </main>
      <button onClick={() => setMode(mode === "input" ? "preview" : "input")}>
        {mode === "input" ? "Submit" : "Edit"}
      </button>
    </>
  );
}

export default App;

import './App.css'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import ScenarioLoader from "./components/ScenarioLoader.jsx"
// import ScenarioGenerator from "./components/ScenarioGenerator"

function App() {
  return (
    <Router>
      <div className="app-container">
        <header>
          <h1>Interactive Mentor Generator</h1>
        </header>
        <main>
          <Routes>
            {/* <Route path={"/"} element={<ScenarioGenerator/>}/> */}
            <Route path={"/scenarios/:id"} element={<ScenarioLoader/>}/>
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

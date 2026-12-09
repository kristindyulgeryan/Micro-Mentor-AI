import {useState} from "react"

function ScenarioImport({onSubmit}){
const [theme, setTheme]=useState("")
const [error, setError] = useState("")

const handleSubmit=(e)=>{
    e.preventDefault()

    if(!theme.trim()){
        setError("Please enter a topic or scenario to continue.")
        return
    }
    onSubmit(theme)
}

return<div className="scenario-input-container">
    <h2>Practice a Real-World Scenario</h2>
    <p>Enter a topic or roleplay situation to start a guided micro-mentor session. </p>


<form onSubmit={handleSubmit}>
    <div className="input-group">
        <input 
        type="text"
        value={theme}
        onChange={(e)=>setTheme(e.target.value)}
        placeholder="Enter a topic"
        className= {error ? 'error' : ''}
        />
        {error && <p className="error-text">{error}</p>}
    </div>
    <button type="submit">
        Generate Scenario
    </button>
</form>
</div>
}

export default ScenarioImport
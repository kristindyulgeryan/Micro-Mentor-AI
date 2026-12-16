import {useState, useEffect} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import axios from 'axios'
import LoadingStatus from './LoadingStatus'
import ScenarioPlayer from "./ScenarioPlayer"
import {API_BASE_URL} from "../util.js"




function ScenarioLoader() {
    const {id} = useParams()
    const navigate = useNavigate()
    const[scenario, setScenario] = useState(null)
    const[loading,setLoading] = useState(true)
    const[error, setError]= useState(null)


    useEffect(()=>{
        loadScenario(id)
    },[id])

    const loadScenario = async(scenarioId)=>{
        setLoading(true)
        setError(null)
        try{
            const response = await axios.get(`${API_BASE_URL}/scenarios/${scenarioId}/complete`)
            setScenario(response.data)
            setLoading(false)
        }catch(err){
            if(err.response?.status === 404){
                setError("Scenario is not found")
            } else {
                setError("Failed to load Scenario")
            }
        } finally {
            setLoading(false)
        }

    }

    const createNewScenario=()=>{
        navigate("/")
    }  

    if(loading){
        return <LoadingStatus theme={"scenario"}/>
    }

    if (error) {
        return (
            <div className="card">
                <div className="error-text">
                    <h2>Scenario Not Found</h2>
                    <p>{error}</p>
                </div>
                <button onClick={createNewScenario}>Go to Scenario generator</button>
            </div>
        )
    }
    

    if(scenario){
        return <div>
            <ScenarioPlayer scenario={scenario} onNewScenario={createNewScenario}/>
        </div>
    }
}

export default ScenarioLoader
import {useState, useeffect} from 'react'


function ScenarioPlayer({scenario,onNewScenario}){
    const [currentNodeId,setCurrentNodeId] = useState(null)
    const[currentNode,setCurrentNode]=useState(null)
    const[options,setOptions]=useState([])
    const[isEnding,setIsEnding]=useState(false)
    const [isSuccessfulOutcome, setisSuccessfulOutcome] = useState(false)

}

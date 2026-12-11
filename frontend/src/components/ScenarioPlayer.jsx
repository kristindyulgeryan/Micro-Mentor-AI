import {useState, useEffect} from 'react'


function ScenarioPlayer({scenario,onNewScenario}){
    const [currentNodeId,setCurrentNodeId] = useState(null)
    const[currentNode,setCurrentNode]=useState(null)
    const[options,setOptions]=useState([])
    const[isEnding,setIsEnding]=useState(false)
    const [isSuccessfulOutcome, setisSuccessfulOutcome] = useState(false)

    useEffect(()=>{
        if(scenario && scenario.root_node){
            const rootNodeId=scenario.root_node.id
            setCurrentNodeId(rootNodeId)
        }
    },[scenario])

    useEffect(()=>{
if(currentNodeId && scenario && scenario.all_nodes){
    const node= scenario.all_nodes[currentNodeId]
    setCurrentNode(node)
    setIsEnding(node.is_ending)
    setisSuccessfulOutcome(node.is_successful_outcome)

    if(!node.is_ending && node.options && node.options.length > 0){
        setOptions(node.options)
    } else{
        setOptions([])
    }
}

    },[currentNodeId,scenario])


    const chooseOption=(optionId)=>{
        setCurrentNodeId(optionId)
    }
    
    const restartScenario=()=>{
        if(scenario && scenario.root_node){
            setCurrentNodeId(scenario.root_node.id)
                }    
    }

    return <div className="scenario-player">
        <header className="scenario-header">
            <h2>{scenario.title}</h2>
        </header>
        <div className="scenario-content">
            {currentNode && <div className="scenario-node">
                <p>{currentNode.content}</p>
                {isEnding? <div className="scenario-ending">
                    <h3>{isSuccessfulOutcome? "Successful Outcome": "Scenario Ended"}</h3>
                </div>}
                </div>}
        </div>
    </div>

}

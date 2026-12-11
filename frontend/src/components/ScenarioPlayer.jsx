import { useState, useEffect } from 'react'

function ScenarioPlayer({ scenario, onNewScenario }) {
    const [currentNodeId, setCurrentNodeId] = useState(null)
    const [currentNode, setCurrentNode] = useState(null)
    const [options, setOptions] = useState([])
    const [isEnding, setIsEnding] = useState(false)
    const [isSuccessfulOutcome, setIsSuccessfulOutcome] = useState(false)

    useEffect(() => {
        if (scenario && scenario.root_node) {
            const rootNodeId = scenario.root_node.id
            setCurrentNodeId(rootNodeId)
        }
    }, [scenario])

    useEffect(() => {
        if (currentNodeId && scenario && scenario.all_nodes) {
            const node = scenario.all_nodes[currentNodeId]
            if (!node) return

            setCurrentNode(node)
            setIsEnding(node.is_ending)
            setIsSuccessfulOutcome(node.is_successful_outcome)

            if (!node.is_ending && node.options && node.options.length > 0) {
                setOptions(node.options)
            } else {
                setOptions([])
            }
        }
    }, [currentNodeId, scenario])

    const chooseOption = (optionId) => {
        setCurrentNodeId(optionId)
    }

    const restartScenario = () => {
        if (scenario && scenario.root_node) {
            setCurrentNodeId(scenario.root_node.id)
        }
    }

    return (
        <div className="scenario-player">
            <header className="scenario-header">
                <h2>{scenario.title}</h2>
            </header>
            <div className="scenario-content">
                {currentNode && (
                    <div className="scenario-node">
                        <p>{currentNode.content}</p>

                        {isEnding ? (
                            <div className="scenario-ending">
                                <h3>{isSuccessfulOutcome ? "Congratulations" : "The End"}</h3>
                                <p>
                                    {isSuccessfulOutcome
                                        ? "You reached a successful outcome"
                                        : "This scenario path has ended."}
                                </p>
                            </div>
                        ) : (
                            <div className="scenario-options">
                                <h3>What will you do?</h3>
                                <div className="options-list">
                                    {options.map((option, index) => {
                                        return (
                                            <button
                                                key={index}
                                                onClick={() => chooseOption(option.node_id)}
                                                className="option-button"
                                            >
                                                {option.text}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className="scenario-controls">
                    <button
                        onClick={restartScenario}
                        className="reset-button"
                    >
                        Restart Scenario
                    </button>
                    {onNewScenario && (
                        <button
                            onClick={onNewScenario}
                            className="new-scenario-button"
                        >
                            New Scenario
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ScenarioPlayer

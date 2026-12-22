import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import ScenarioInput from './ScenarioInput.jsx'
import LoaderStatus from './LoadingStatus.jsx'
import { API_BASE_URL } from '../util.js'

function ScenarioGenerator() {
  const navigate = useNavigate()
  const [theme, setTheme] = useState('')
  const [jobId, setJobId] = useState(null)
  const [jobStatus, setJobStatus] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchScenario = useCallback(async (id) => {
    try {
      setLoading(false)
      setJobStatus('completed')
      navigate(`/scenarios/${id}`)
    } catch (e) {
      setError(`Failed to load scenario: ${e.message}`)
      setLoading(false)
    }
  }, [navigate])

  const pollJobStatus = useCallback(async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/jobs/${id}`)
      const { status, scenario_id, error: jobError } = response.data
      setJobStatus(status)

      if (status === 'completed' && scenario_id) {
        fetchScenario(scenario_id)
      } else if (status === 'failed' || jobError) {
        setError(jobError || 'Failed to generate scenario')
        setLoading(false)
      }
    } catch (e) {
      if (e.response?.status !== 404) {
        setError(`Failed to check scenario status: ${e.message}`)
        setLoading(false)
      }
    }
  }, [fetchScenario])

  useEffect(() => {
    if (!jobId || jobStatus !== 'processing') return

    const pollInterval = setInterval(() => {
      pollJobStatus(jobId)
    }, 5000)

    return () => clearInterval(pollInterval)
  }, [jobId, jobStatus, pollJobStatus])

  const generateScenario = async (inputTheme) => {
    setLoading(true)
    setError(null)
    setTheme(inputTheme)

    try {
      const response = await axios.post(`${API_BASE_URL}/scenarios/create`, { theme: inputTheme })
      const { job_id, status } = response.data
      setJobId(job_id)
      setJobStatus(status)

      pollJobStatus(job_id)
    } catch (e) {
      setLoading(false)
      setError(`Failed to generate scenario: ${e.message}`)
    }
  }

  const reset = () => {
    setJobId(null)
    setJobStatus(null)
    setError(null)
    setTheme('')
    setLoading(false)
  }

  return (
    <div className="scenario-generator">
      {error && (
        <div className="error-text">
          <p>{error}</p>
          <button onClick={reset}>Try Again</button>
        </div>
      )}
      {!jobId && !error && !loading && <ScenarioInput onSubmit={generateScenario} />}
      {loading && <LoaderStatus theme={theme} />}
    </div>
  )
}

export default ScenarioGenerator

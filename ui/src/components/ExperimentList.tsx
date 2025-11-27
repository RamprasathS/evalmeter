import { useQuery } from '@tanstack/react-query'
import { fetchExperiments } from '../api/client'
import './ExperimentList.css'

interface ExperimentListProps {
  onSelectExperiment: (id: string) => void
}

export default function ExperimentList({ onSelectExperiment }: ExperimentListProps) {
  const { data: experiments, isLoading, error } = useQuery({
    queryKey: ['experiments'],
    queryFn: fetchExperiments,
    retry: 3,
    retryDelay: 1000,
  })

  if (isLoading) {
    return <div className="loading">Loading experiments...</div>
  }

  if (error) {
    return (
      <div className="experiment-list">
        <div className="page-header">
          <h1>Experiments</h1>
          <p>All evaluation experiments</p>
        </div>
        <div className="error">
          <h3>⚠️ Unable to connect to API</h3>
          <p>Please make sure the API server is running:</p>
          <code>evalmeter-api</code>
          <p style={{ marginTop: '1rem' }}>
            Error: {error?.message || 'Connection failed'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="experiment-list">
      <div className="page-header">
        <h1>Experiments</h1>
        <p>All evaluation experiments</p>
      </div>

      {!experiments || experiments.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <h3>No experiments found</h3>
            <p>Run your first evaluation to get started</p>
            <code>evalmeter run --data data.csv --experiment my-first-eval</code>
          </div>
        </div>
      ) : (
        <div className="experiments-grid">
          {experiments.map((exp) => (
            <div
              key={exp.id}
              className="experiment-card"
              onClick={() => onSelectExperiment(exp.id)}
            >
              <div className="experiment-header">
                <h3>{exp.name}</h3>
                <span className={`status-badge status-${exp.status}`}>
                  {exp.status}
                </span>
              </div>
              
              <div className="experiment-info">
                {exp.project_id && (
                  <div className="info-row">
                    <span className="label">Project</span>
                    <span className="value project-badge">{exp.project_id}</span>
                  </div>
                )}
                <div className="info-row">
                  <span className="label">Model</span>
                  <span className="value">{exp.model_id.split('.').pop()}</span>
                </div>
                <div className="info-row">
                  <span className="label">Samples</span>
                  <span className="value">{exp.samples_count}</span>
                </div>
                <div className="info-row">
                  <span className="label">Avg Score</span>
                  <span className="value score">{exp.avg_score.toFixed(3)}</span>
                </div>
                <div className="info-row">
                  <span className="label">Created</span>
                  <span className="value">
                    {new Date(exp.created_at).toLocaleDateString()}
                  </span>
                </div>
                {exp.comments && (
                  <div className="experiment-comments">
                    {exp.comments}
                  </div>
                )}
              </div>

              <div className="experiment-footer">
                <span className="view-details">View Details →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

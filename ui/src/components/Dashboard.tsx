import { useQuery } from '@tanstack/react-query'
import { Activity, CheckCircle, XCircle, Database } from 'lucide-react'
import { fetchExperiments, fetchStats } from '../api/client'
import './Dashboard.css'

interface DashboardProps {
  onSelectExperiment: (id: string) => void
}

export default function Dashboard({ onSelectExperiment }: DashboardProps) {
  const { data: experiments, isLoading: expLoading, error: expError } = useQuery({
    queryKey: ['experiments'],
    queryFn: fetchExperiments,
    retry: 3,
    retryDelay: 1000,
  })

  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery({
    queryKey: ['stats'],
    queryFn: fetchStats,
    retry: 3,
    retryDelay: 1000,
  })

  if (expLoading || statsLoading) {
    return <div className="loading">Loading dashboard...</div>
  }

  if (expError || statsError) {
    return (
      <div className="dashboard">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Overview of all evaluation experiments</p>
        </div>
        <div className="error">
          <h3>⚠️ Unable to connect to API</h3>
          <p>Please make sure the API server is running:</p>
          <code>evalmeter-api</code>
          <p style={{ marginTop: '1rem' }}>
            Error: {expError?.message || statsError?.message || 'Connection failed'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of all evaluation experiments</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={24} />
          </div>
          <div className="stat-label">Total Experiments</div>
          <div className="stat-value">{stats?.total_experiments || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon success">
            <CheckCircle size={24} />
          </div>
          <div className="stat-label">Completed</div>
          <div className="stat-value">{stats?.completed || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Database size={24} />
          </div>
          <div className="stat-label">Total Samples</div>
          <div className="stat-value">{stats?.total_samples || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={24} />
          </div>
          <div className="stat-label">Avg Score</div>
          <div className="stat-value">{stats?.avg_score?.toFixed(3) || '0.000'}</div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem' }}>Recent Experiments</h2>
        
        {!experiments || experiments.length === 0 ? (
          <div className="empty-state">
            <h3>No experiments found</h3>
            <p>Run your first evaluation to get started</p>
            <code>evalmeter run --data data.csv --experiment my-first-eval</code>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Model</th>
                  <th>Status</th>
                  <th>Samples</th>
                  <th>Avg Score</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {experiments.map((exp) => (
                  <tr key={exp.id} onClick={() => onSelectExperiment(exp.id)}>
                    <td><strong>{exp.name}</strong></td>
                    <td>{exp.model_id.split('.').pop()}</td>
                    <td>
                      <span className={`status-badge status-${exp.status}`}>
                        {exp.status}
                      </span>
                    </td>
                    <td>{exp.samples_count}</td>
                    <td>{exp.avg_score.toFixed(3)}</td>
                    <td>{new Date(exp.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

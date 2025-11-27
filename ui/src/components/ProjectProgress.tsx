import { useQuery } from '@tanstack/react-query'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { TrendingUp } from 'lucide-react'
import axios from 'axios'
import './ProjectProgress.css'

const API_BASE_URL = 'http://localhost:8000'

interface ProjectProgressProps {
  projectId: string
}

export default function ProjectProgress({ projectId }: ProjectProgressProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['project-progress', projectId],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/api/projects/${projectId}/experiments`)
      return response.data
    },
    retry: 3,
    retryDelay: 1000,
  })

  if (isLoading) {
    return <div className="loading">Loading project progress...</div>
  }

  if (error) {
    return (
      <div className="error">
        <h3>⚠️ Unable to load project progress</h3>
        <p>Error: {error?.message || 'Failed to fetch data'}</p>
      </div>
    )
  }

  if (!data || !data.experiments || data.experiments.length === 0) {
    return (
      <div className="project-progress">
        <div className="page-header">
          <h1>Project Progress</h1>
          <p>Project: {projectId}</p>
        </div>
        <div className="empty-state">
          <h3>No experiments found for this project</h3>
          <p>Run experiments with this project ID to see progress</p>
        </div>
      </div>
    )
  }

  // Prepare chart data
  const chartData = data.experiments.map((exp: any, index: number) => ({
    name: `Exp ${index + 1}`,
    fullName: exp.name,
    score: exp.avg_score,
    date: new Date(exp.created_at).toLocaleDateString(),
  }))

  // Calculate improvement
  const firstScore = data.experiments[0]?.avg_score || 0
  const lastScore = data.experiments[data.experiments.length - 1]?.avg_score || 0
  
  // Handle edge cases for improvement calculation
  let improvement = 0
  let improvementType: 'percentage' | 'absolute' = 'percentage'
  
  if (firstScore === 0 && lastScore === 0) {
    improvement = 0
  } else if (firstScore === 0) {
    // If starting from 0, show absolute score improvement (not percentage)
    improvement = lastScore
    improvementType = 'absolute'
  } else {
    // Calculate percentage change
    improvement = ((lastScore - firstScore) / firstScore) * 100
    improvementType = 'percentage'
  }

  return (
    <div className="project-progress">
      <div className="page-header">
        <h1>
          <TrendingUp size={32} style={{ marginRight: '0.5rem' }} />
          Project Progress
        </h1>
        <p>Project: <strong>{projectId}</strong></p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Experiments</div>
          <div className="stat-value">{data.total_experiments}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">First Score</div>
          <div className="stat-value">{firstScore.toFixed(3)}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Latest Score</div>
          <div className="stat-value">{lastScore.toFixed(3)}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Improvement</div>
          <div className={`stat-value ${improvement >= 0 ? 'positive' : 'negative'}`}>
            {improvementType === 'absolute' 
              ? `+${(improvement * 100).toFixed(1)}% (from 0)` 
              : `${improvement >= 0 ? '+' : ''}${improvement.toFixed(1)}%`
            }
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Score Progress Over Time</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="name" 
              stroke="#64748b"
            />
            <YAxis 
              stroke="#64748b"
              domain={[0, 1]}
            />
            <Tooltip 
              contentStyle={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                color: '#1e293b',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              labelStyle={{
                color: '#1e293b',
                fontWeight: 600,
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#2563eb" 
              strokeWidth={3}
              dot={{ fill: '#2563eb', r: 6 }}
              activeDot={{ r: 8 }}
              name="Average Score"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Experiment Timeline</h3>
        <div className="timeline">
          {data.experiments.map((exp: any, index: number) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker">{index + 1}</div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h4>{exp.name}</h4>
                  <span className={`status-badge status-${exp.status}`}>
                    {exp.status}
                  </span>
                </div>
                <div className="timeline-meta">
                  <span className="timeline-date">{new Date(exp.created_at).toLocaleString()}</span>
                  <span className="timeline-score">Score: {exp.avg_score.toFixed(3)}</span>
                </div>
                {exp.comments && (
                  <div className="timeline-comments">
                    <strong>Comments:</strong> {exp.comments}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

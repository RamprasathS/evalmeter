import { useQuery } from '@tanstack/react-query'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import { fetchExperiment, fetchMetrics, fetchResults } from '../api/client'
import './ExperimentDetail.css'

interface ExperimentDetailProps {
  experimentId: string
  onBack?: () => void
}

export default function ExperimentDetail({ experimentId, onBack }: ExperimentDetailProps) {
  const { data: experiment, isLoading: expLoading } = useQuery({
    queryKey: ['experiment', experimentId],
    queryFn: () => fetchExperiment(experimentId),
  })

  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['metrics', experimentId],
    queryFn: () => fetchMetrics(experimentId),
  })

  const { data: results, isLoading: resultsLoading } = useQuery({
    queryKey: ['results', experimentId],
    queryFn: () => fetchResults(experimentId),
  })

  if (expLoading || metricsLoading || resultsLoading) {
    return <div className="loading">Loading experiment details...</div>
  }

  if (!experiment) {
    return <div className="error">Experiment not found</div>
  }

  // Prepare chart data
  const chartData = metrics?.map(m => ({
    name: m.metric_name.replace(/_/g, ' '),
    value: m.metric_value,
  })) || []

  return (
    <div className="experiment-detail">
      <div className="page-header">
        {onBack && (
          <button className="back-button" onClick={onBack}>
            <ArrowLeft size={20} />
            <span>Back to Experiments</span>
          </button>
        )}
        <h1>{experiment.name}</h1>
        <p>Experiment ID: {experiment.id.substring(0, 8)}</p>
      </div>

      <div className="detail-grid">
        <div className="card">
          <h3>Experiment Info</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Model</span>
              <span className="info-value">{experiment.model_id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status</span>
              <span className={`status-badge status-${experiment.status}`}>
                {experiment.status}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Dataset</span>
              <span className="info-value">{experiment.dataset_path}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Created</span>
              <span className="info-value">
                {new Date(experiment.created_at).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Metrics</h3>
          {metrics && metrics.length > 0 ? (
            <div className="metrics-grid">
              {metrics.map((metric) => (
                <div key={metric.metric_name} className="metric-item">
                  <span className="metric-label">{metric.metric_name}</span>
                  <span className="metric-value">{metric.metric_value.toFixed(4)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-text">No metrics available</p>
          )}
        </div>
      </div>

      {chartData.length > 0 && (
        <div className="card chart-card">
          <h3>Metrics Visualization</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="name" 
                stroke="#888"
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis stroke="#888" />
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
              <Bar dataKey="value" fill="url(#colorGradient)" />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#667eea" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#764ba2" stopOpacity={0.8} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="card">
        <h3>Results ({results?.length || 0} samples)</h3>
        {results && results.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Input</th>
                  <th>Output</th>
                  <th>Expected</th>
                  <th>Scores</th>
                  <th>Latency</th>
                </tr>
              </thead>
              <tbody>
                {results.slice(0, 20).map((result) => (
                  <tr key={result.id}>
                    <td className="text-cell">{result.input_text.substring(0, 50)}...</td>
                    <td className="text-cell">{result.output_text.substring(0, 50)}...</td>
                    <td className="text-cell">{result.expected_text.substring(0, 50)}...</td>
                    <td>
                      <div className="scores-cell">
                        {Object.entries(result.scores).slice(0, 3).map(([key, value]) => (
                          <span key={key} className="score-badge">
                            {key}: {typeof value === 'number' ? value.toFixed(3) : value}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>{result.latency_ms.toFixed(0)}ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-text">No results available</p>
        )}
      </div>
    </div>
  )
}

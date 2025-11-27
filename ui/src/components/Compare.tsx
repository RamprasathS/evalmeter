import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { fetchExperiments, fetchMetrics } from '../api/client'
import './Compare.css'

export default function Compare() {
  const [exp1Id, setExp1Id] = useState<string>('')
  const [exp2Id, setExp2Id] = useState<string>('')

  const { data: experiments } = useQuery({
    queryKey: ['experiments'],
    queryFn: fetchExperiments,
  })

  const { data: metrics1 } = useQuery({
    queryKey: ['metrics', exp1Id],
    queryFn: () => fetchMetrics(exp1Id),
    enabled: !!exp1Id,
  })

  const { data: metrics2 } = useQuery({
    queryKey: ['metrics', exp2Id],
    queryFn: () => fetchMetrics(exp2Id),
    enabled: !!exp2Id,
  })

  if (!experiments || experiments.length < 2) {
    return (
      <div className="compare">
        <div className="page-header">
          <h1>Compare Experiments</h1>
          <p>Need at least 2 experiments to compare</p>
        </div>
        <div className="empty-state">
          <h3>Not enough experiments</h3>
          <p>Run more evaluations to enable comparison</p>
        </div>
      </div>
    )
  }

  // Prepare comparison data
  const comparisonData: any[] = []
  if (metrics1 && metrics2) {
    const allMetricNames = new Set([
      ...metrics1.map(m => m.metric_name),
      ...metrics2.map(m => m.metric_name),
    ])

    allMetricNames.forEach(name => {
      const m1 = metrics1.find(m => m.metric_name === name)
      const m2 = metrics2.find(m => m.metric_name === name)
      
      comparisonData.push({
        metric: name.replace(/_/g, ' '),
        exp1: m1?.metric_value || 0,
        exp2: m2?.metric_value || 0,
        diff: (m1?.metric_value || 0) - (m2?.metric_value || 0),
      })
    })
  }

  const exp1Name = experiments.find(e => e.id === exp1Id)?.name || 'Experiment 1'
  const exp2Name = experiments.find(e => e.id === exp2Id)?.name || 'Experiment 2'

  return (
    <div className="compare">
      <div className="page-header">
        <h1>Compare Experiments</h1>
        <p>Side-by-side comparison of evaluation metrics</p>
      </div>

      <div className="card">
        <h3>Select Experiments</h3>
        <div className="select-grid">
          <div>
            <label>Experiment 1</label>
            <select value={exp1Id} onChange={(e) => setExp1Id(e.target.value)}>
              <option value="">Select experiment...</option>
              {experiments.map((exp) => (
                <option key={exp.id} value={exp.id}>
                  {exp.name} ({exp.id.substring(0, 8)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Experiment 2</label>
            <select value={exp2Id} onChange={(e) => setExp2Id(e.target.value)}>
              <option value="">Select experiment...</option>
              {experiments.map((exp) => (
                <option key={exp.id} value={exp.id} disabled={exp.id === exp1Id}>
                  {exp.name} ({exp.id.substring(0, 8)})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {exp1Id && exp2Id && comparisonData.length > 0 && (
        <>
          <div className="card">
            <h3>Comparison Table</h3>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>{exp1Name}</th>
                    <th>{exp2Name}</th>
                    <th>Difference</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row) => (
                    <tr key={row.metric}>
                      <td><strong>{row.metric}</strong></td>
                      <td>{row.exp1.toFixed(4)}</td>
                      <td>{row.exp2.toFixed(4)}</td>
                      <td>
                        <span className={`diff-badge ${row.diff > 0 ? 'positive' : row.diff < 0 ? 'negative' : 'neutral'}`}>
                          {row.diff > 0 ? '+' : ''}{row.diff.toFixed(4)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <h3>Visual Comparison</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="metric" 
                  stroke="#888"
                  angle={-45}
                  textAnchor="end"
                  height={120}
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
                <Legend />
                <Bar dataKey="exp1" fill="#667eea" name={exp1Name} />
                <Bar dataKey="exp2" fill="#764ba2" name={exp2Name} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  )
}

import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface ExperimentSummary {
  id: string
  name: string
  project_id?: string | null
  model_id: string
  status: string
  dataset_path: string
  created_at: string
  samples_count: number
  avg_score: number
  comments?: string | null
}

export interface ExperimentDetail {
  id: string
  name: string
  project_id?: string | null
  model_id: string
  status: string
  dataset_path: string
  created_at: string
  updated_at?: string | null
  comments?: string | null
  config: Record<string, any>
}

export interface Metric {
  metric_name: string
  metric_value: number
}

export interface Result {
  id: string
  input_text: string
  output_text: string
  expected_text: string
  scores: Record<string, number>
  latency_ms: number
}

export interface Stats {
  total_experiments: number
  completed: number
  running: number
  failed: number
  total_samples: number
  avg_score: number
}

export async function fetchExperiments(): Promise<ExperimentSummary[]> {
  try {
    const response = await api.get('/api/experiments')
    return response.data
  } catch (error: any) {
    console.error('Failed to fetch experiments:', error)
    throw new Error(error.response?.data?.detail || 'Failed to fetch experiments')
  }
}

export async function fetchExperiment(id: string): Promise<ExperimentDetail> {
  try {
    const response = await api.get(`/api/experiments/${id}`)
    return response.data
  } catch (error: any) {
    console.error('Failed to fetch experiment:', error)
    throw new Error(error.response?.data?.detail || 'Failed to fetch experiment')
  }
}

export async function fetchMetrics(experimentId: string): Promise<Metric[]> {
  try {
    const response = await api.get(`/api/experiments/${experimentId}/metrics`)
    return response.data
  } catch (error: any) {
    console.error('Failed to fetch metrics:', error)
    throw new Error(error.response?.data?.detail || 'Failed to fetch metrics')
  }
}

export async function fetchResults(experimentId: string): Promise<Result[]> {
  try {
    const response = await api.get(`/api/experiments/${experimentId}/results`)
    return response.data
  } catch (error: any) {
    console.error('Failed to fetch results:', error)
    throw new Error(error.response?.data?.detail || 'Failed to fetch results')
  }
}

export async function fetchStats(): Promise<Stats> {
  try {
    const response = await api.get('/api/stats')
    return response.data
  } catch (error: any) {
    console.error('Failed to fetch stats:', error)
    throw new Error(error.response?.data?.detail || 'Failed to fetch stats')
  }
}

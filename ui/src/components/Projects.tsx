import { useQuery } from '@tanstack/react-query'
import { FolderKanban } from 'lucide-react'
import axios from 'axios'
import './Projects.css'

const API_BASE_URL = 'http://localhost:8000'

interface ProjectsProps {
  onSelectProject: (projectId: string) => void
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/api/projects`)
      return response.data
    },
    retry: 3,
    retryDelay: 1000,
  })

  if (isLoading) {
    return <div className="loading">Loading projects...</div>
  }

  if (error) {
    return (
      <div className="projects">
        <div className="page-header">
          <h1>Projects</h1>
          <p>Track experiment progress by project</p>
        </div>
        <div className="error">
          <h3>⚠️ Unable to load projects</h3>
          <p>Error: {error?.message || 'Failed to fetch data'}</p>
        </div>
      </div>
    )
  }

  const projects = data?.projects || []

  return (
    <div className="projects">
      <div className="page-header">
        <h1>Projects</h1>
        <p>Track experiment progress by project</p>
      </div>

      {projects.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <h3>No projects found</h3>
            <p>Create experiments with a project_id to group them</p>
            <code>evalmeter run --data data.csv --project my-project --experiment test-1</code>
          </div>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((projectId: string) => (
            <div
              key={projectId}
              className="project-card"
              onClick={() => onSelectProject(projectId)}
            >
              <div className="project-icon">
                <FolderKanban size={32} />
              </div>
              <h3>{projectId}</h3>
              <div className="project-footer">
                <span className="view-progress">View Progress →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

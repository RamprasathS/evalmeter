import { BarChart3, FileText, GitCompare, Activity, FolderKanban } from 'lucide-react'
import './Sidebar.css'

type Page = 'dashboard' | 'experiments' | 'detail' | 'compare' | 'projects' | 'project-progress'

interface SidebarProps {
  currentPage: Page
  onNavigate: (page: Page) => void
}

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Activity size={32} className="logo-icon" />
        <h2>EvalMeter</h2>
        <p>Measure AI Quality</p>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          <BarChart3 size={20} />
          <span>Dashboard</span>
        </button>

        <button
          className={`nav-item ${currentPage === 'projects' || currentPage === 'project-progress' ? 'active' : ''}`}
          onClick={() => onNavigate('projects')}
        >
          <FolderKanban size={20} />
          <span>Projects</span>
        </button>

        <button
          className={`nav-item ${currentPage === 'experiments' || currentPage === 'detail' ? 'active' : ''}`}
          onClick={() => onNavigate('experiments')}
        >
          <FileText size={20} />
          <span>Experiments</span>
        </button>

        <button
          className={`nav-item ${currentPage === 'compare' ? 'active' : ''}`}
          onClick={() => onNavigate('compare')}
        >
          <GitCompare size={20} />
          <span>Compare</span>
        </button>
      </nav>

      <div className="sidebar-footer">
        <p>v0.1.0</p>
        <p>Powered by AWS Bedrock</p>
      </div>
    </aside>
  )
}

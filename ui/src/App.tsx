import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Dashboard from './components/Dashboard'
import ExperimentList from './components/ExperimentList'
import ExperimentDetail from './components/ExperimentDetail'
import Compare from './components/Compare'
import Projects from './components/Projects'
import ProjectProgress from './components/ProjectProgress'
import Sidebar from './components/Sidebar'
import './App.css'

const queryClient = new QueryClient()

type Page = 'dashboard' | 'experiments' | 'detail' | 'compare' | 'projects' | 'project-progress'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [selectedExperimentId, setSelectedExperimentId] = useState<string | null>(null)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const handleSelectExperiment = (id: string) => {
    setSelectedExperimentId(id)
    setCurrentPage('detail')
  }

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId)
    setCurrentPage('project-progress')
  }

  const handleNavigate = (page: Page) => {
    setCurrentPage(page)
    // Clear selections when navigating away
    if (page !== 'detail') {
      setSelectedExperimentId(null)
    }
    if (page !== 'project-progress') {
      setSelectedProjectId(null)
    }
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
        <main className="main-content">
          {currentPage === 'dashboard' && (
            <Dashboard onSelectExperiment={handleSelectExperiment} />
          )}
          {currentPage === 'experiments' && (
            <ExperimentList onSelectExperiment={handleSelectExperiment} />
          )}
          {currentPage === 'detail' && selectedExperimentId && (
            <ExperimentDetail 
              experimentId={selectedExperimentId}
              onBack={() => handleNavigate('experiments')}
            />
          )}
          {currentPage === 'projects' && (
            <Projects onSelectProject={handleSelectProject} />
          )}
          {currentPage === 'project-progress' && selectedProjectId && (
            <ProjectProgress projectId={selectedProjectId} />
          )}
          {currentPage === 'compare' && <Compare />}
        </main>
      </div>
    </QueryClientProvider>
  )
}

export default App

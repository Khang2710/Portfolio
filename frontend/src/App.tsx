import { useState, useEffect } from 'react';
import { Layout, Hero, About, Timeline, Projects, ProjectDetail, Contact } from './components';
import { projectsData } from './components/data/projectsData';
import './styles/App.css';

function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  // Sync state with URL path & hash
  useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      let foundId: string | null = null;

      // Check path /projects/:id
      if (path.startsWith('/projects/')) {
        const id = path.replace('/projects/', '').replace('/', '');
        if (projectsData.some((p) => p.id === id)) {
          foundId = id;
        }
      }
      // Check hash #projects/:id
      else if (hash.startsWith('#projects/')) {
        const id = hash.replace('#projects/', '');
        if (projectsData.some((p) => p.id === id)) {
          foundId = id;
        }
      }

      setActiveProjectId(foundId);
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  const handleSelectProject = (projectId: string) => {
    setActiveProjectId(projectId);
    window.history.pushState(null, '', `/projects/${projectId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setActiveProjectId(null);
    window.history.pushState(null, '', '/#projects');
    setTimeout(() => {
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const selectedProject = projectsData.find((p) => p.id === activeProjectId);

  return (
    <Layout>
      <div className="fade-in">
        {selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            onBack={handleBackToProjects}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Timeline />
            <Projects onSelectProject={handleSelectProject} />
            <Contact />
          </>
        )}
      </div>
    </Layout>
  );
}

export default App;

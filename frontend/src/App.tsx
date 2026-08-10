import { Layout, Hero, About, Timeline, Projects, Contact } from './components'
import './styles/App.css'

function App() {
  return (
    <Layout>
      <div className="fade-in">
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Contact />
      </div>
    </Layout>
  )
}

export default App

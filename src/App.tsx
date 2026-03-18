import heroAvatar from './assets/hero.png'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

function App() {
  return (
    <main className="min-h-screen">
      <Hero name="CXH" avatarSrc={heroAvatar} />
      <Projects />
    </main>
  )
}

export default App

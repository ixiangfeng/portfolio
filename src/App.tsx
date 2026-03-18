import heroAvatar from './assets/hero.png'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

function App() {
  return (
    <main className="min-h-screen">
      <Hero
        name="CXH"
        tagline="我是一名后端开发工程师，现在是一名 AI 应用工程师。"
        avatarSrc={heroAvatar}
      />
      <Projects />
    </main>
  )
}

export default App

import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/sections/About'
import { Team } from './components/sections/Team'
import { Matches } from './components/sections/Matches'
import { News } from './components/sections/News'
import { Sponsors } from './components/sections/Sponsors'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-pitch-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <Matches />
        <News />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

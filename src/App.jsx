import './App.css'
import ComoFunciona from './components/ComoFunciona'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Materias from './components/Materias'
import Modalidades from './components/Modalidades'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Materias />
        <Modalidades />
        <ComoFunciona />
      </main>
      <Footer />
    </>
  )
}

export default App

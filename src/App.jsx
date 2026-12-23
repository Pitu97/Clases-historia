import './App.css'
import ComoFunciona from './components/ComoFunciona'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ComoFunciona />
      </main>
      <Footer />
    </>
  )
}

export default App

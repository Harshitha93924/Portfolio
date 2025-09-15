import React from 'react'
import './App.css'
import Navbar from './Components/navbar/navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/about/About'
import Projects from './Components/Projects/Projects'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App

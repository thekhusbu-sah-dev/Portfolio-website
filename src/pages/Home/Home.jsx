import React from 'react'
import Hero from '../../sections/Hero/Hero'
import About from '../../sections/About/About'
import Skills from '../../sections/Skills/Skills'
import Experience from '../../sections/Experience/Experience'
import Projects from '../../sections/Projects/Projects'
import Contact from '../../sections/Contact/Contact'
import './Home.css'

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </div>
  )
}

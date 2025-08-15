import { useState } from 'react'
import './App.css'
import Nav from './components/nav'
import Hero from './components/Hero'
import Service from './components/Service'
import Review from './components/Review'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Nav/>
       <Hero/>
       <Service/>
       <Review/>
       <Footer/>
    </>
  )
}

export default App

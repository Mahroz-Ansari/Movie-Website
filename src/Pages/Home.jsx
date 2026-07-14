import React from 'react'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Herosection from './Herosection'
import Movie from '../component/UI/Movie'

const Home = () => {
  return (
    <>
      <Herosection />
      <About />
      <Movie/>
      <Contact />
    </>
  )
}

export default Home
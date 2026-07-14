import React from 'react'
import { NavLink } from 'react-router-dom'

const Herosection = () => {
  return (
     <section className="home">
      <div className="homeContainer">
        <div className="content">
          <div>EXPLORE THE LATEST IN MOVIE INDUSTRIES</div>
          <h1>Unlimites Movie , TV Shows & More.</h1>
          <p>Discover the top Best Movies and Dramas with a catchy subtitle like Your Ultimate Guide to Must-Watch Content. </p>
          <NavLink to='/movie'>
            <button className='btn'>Explore Now</button>
          </NavLink>

        </div>
        <div className="image">
          <img src="/image.jpeg" alt="" />
        </div>
      </div>
    </section>
  )
}

export default Herosection
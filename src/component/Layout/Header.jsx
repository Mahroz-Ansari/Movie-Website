import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
import { FaBars } from "react-icons/fa";

const Header = () => {

  const [isOpen, setIsOpen] = useState(false)
  return (
    <header>
      <nav className='navbar'>
        <div className="logo">
          <img src="/logo.png" alt="MOVIES." />
        </div>
        <div className="bars" onClick={() => setIsOpen(!isOpen)}>
          <FaBars />
        </div>
        <ul className={`nav-links ${isOpen ? open : ''}`}>
          <NavLink to='/' className={({ isActive }) => isActive ? "link green" : "link"}>Home</NavLink>
          <NavLink to='/about' className={({ isActive }) => isActive ? "link green" : "link"}>About</NavLink>
          <NavLink to='/movie' className={({ isActive }) => isActive ? "link green" : "link"}>Movie</NavLink>
          <NavLink to='/contact' className={({ isActive }) => isActive ? "link green" : "link"}>Contact</NavLink>
        </ul>
      </nav>
    </header>
  )
}

export default Header
import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className='footerContainer'>
      <div className="footerContent">
        <div className="left">
          <div className="footerLogo">
            MOVIES.
          </div>
          <div className="icons">
           <span><FaYoutube /></span> 
           <span><FaInstagram /></span> 
            <span><FaLinkedinIn /></span>
           <span><FaGithub /></span> 

          </div>
        </div>
        <div className="right">
          <div className="detail">
            <h6>Shopping</h6>
            <p>Computer Store</p>
            <p>Laptop Store</p>
            <p>Accessories</p>
            <p>Sales & Discount</p>
          </div>
          <div className="detail">
            <h6>Experience</h6>
            <p>Contact Us</p>
            <p>Payment Method</p>
            <p>Delivery</p>
            <p>Return and Exchange</p>
          </div>
          <div className="detail">
            <h6>Newsletter</h6>
            <p className='para'>Be the first to know about new arrivals , sales and promos!</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
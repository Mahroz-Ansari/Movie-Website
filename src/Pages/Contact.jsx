import React from 'react'

const Contact = () => {
  return (
    <div className='contact'>
      <h6>Contact</h6>
      <p>Get in touch with us. We are always here to help you.</p>
      <form action="">
        <div>
          <label htmlFor="name">Full Name</label> <br/>
          <input type="text" name= "username" id="name" placeholder='Enter Full Name' />
        </div>
        <div>
          <label htmlFor="mail">Email Address</label><br/>
          <input type="email" name= "email" id="mail" placeholder='Abc@Thapa.com' />
        </div>
        <div>
          <label htmlFor="mess">Message</label><br/>
          <textarea type="text" name= "message" id="mess" placeholder='We are always here to help you' />
        </div>
        <button className='btn'>Send Message</button>
      </form>
    </div>
  )
}

export default Contact
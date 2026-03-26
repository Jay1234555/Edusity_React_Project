import React from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';


const Navbar = () => {
  return (
   <nav className='Container'>
    <img src={logo} alt="" className='logo' />
    <ul>
        <li><a href='Hero'>Home</a></li>
        <li><a href='Programs'>Programs</a></li>
        <li><a href='About'>About us</a></li>
        <li><a href='Campus'>Campus</a></li>
        <li><a href='Testimonials'>Testimonials</a></li>
        <li><a href='Contact'>Contact us</a></li>
    </ul>

   </nav>
  )
}

export default Navbar

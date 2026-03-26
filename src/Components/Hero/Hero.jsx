import React from 'react'
import './Hero.css'
import dark_arrows from '../../Assets/dark_arrows.png'


const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero-text">
            <h1>We Ensure Better Education for a Better Future</h1>
            <p>Our cutting-edge curriculum and experienced faculty are dedicated to providing an exceptional learning experience.</p>
            <button className='btn'>Explore More<img src={dark_arrows} alt=''></img></button>
        </div>
      
    </div>
  )
}

export default Hero

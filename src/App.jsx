import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import AboutUs from './Components/About_us/AboutUs'
import Campus from './Components/Campus/Campus'
import Testimonials from './Components/Testimonials/Testimonials'
import ContantUS from './Components/Contant_US/ContantUS'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Programs />
      <AboutUs />
      <Campus />
      <Testimonials />
      <ContantUS />
      <Footer />
    </div>
  )
}

export default App

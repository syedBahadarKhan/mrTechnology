import React from 'react'
import Navbar from '../components/Navbar'
import Products from '../components/product'
import Footer from '../components/footer'


function Courses () {
   
  return (
  <>
  <Navbar/>
  <div className='min-h-screen bg-white'>
 <Products/>
  </div>
 
  <Footer/>
  </>
  )
}

export default Courses
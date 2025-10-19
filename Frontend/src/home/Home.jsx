import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import  Services  from '../components/services'
import  Footer  from '../components/footer'

function Home  (){
  return (
   <>
     <Navbar/>
     <Banner/>
     <Services/>
     <Footer/>
   </>
  )
}

export default Home
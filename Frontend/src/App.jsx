import React from 'react'


import './index.css'; 
import {} from "react-router-dom"
import Home from './Home/home';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Courses from './courses/Courses';
import Signup from './components/Signup';


const App = () => {
  return (
    <>
    {/* <Home/>
    <Products/> */}
    
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/services' element={<Courses/>}/>
       <Route path='/signup' element={<Signup/>}/>
    </Routes>
    
   
    

  </>
   
  )
}

export default App
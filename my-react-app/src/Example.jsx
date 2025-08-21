import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import {Routes, Route} from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Notfound from './components/Notfound'
import JobDetails from './components/JobDetails'

const Example = () => {
  return (
    <div>
      <Navbar />
      <div className='container'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Products' element={<Products />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='*' element={<Notfound />} />
        <Route path=':id' element={<JobDetails />} />
      </Routes>
      </div>
    </div>
  )
}

export default Example

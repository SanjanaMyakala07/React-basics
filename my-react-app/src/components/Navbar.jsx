import React from 'react'
import {Link, useNavigate} from 'react-router-dom'

const Navbar = () => {

   const navigate = useNavigate();
  return (
    <div className='navbar'>
      <ul>
        <Link to='/'><li>Home</li></Link>
        <Link to='/Products'><li>Products</li></Link>
        <Link to='/About'><li>About</li></Link>
        <Link to='/Contact'><li>Contact</li></Link>
      </ul>
      <button onClick={()=>navigate('/Products',{replace:true})}>Get Started</button>
    </div>
  )
}

export default Navbar

import React from 'react'
import { useNavigate } from 'react-router-dom'
const Notfound = () => {

  const navigate =useNavigate();
  return (
    <div>
      <h2>404 | page Not Found</h2> <br />
      <button onClick={()=>navigate('/')}>Go To HomePage</button>
    </div>
  )
}

export default Notfound

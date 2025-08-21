import React, { useContext } from 'react'
import { UserContext } from '../Context'

const ChildC = () => {
    const user = useContext(UserContext); // step 4: consume the context
  return (
    <div>
      {user.name}
    </div>
  )
}

export default ChildC

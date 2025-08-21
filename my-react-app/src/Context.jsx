import React from 'react'
import { createContext, useState } from 'react'
import ChildA from './Context hook/ChildA';

const UserContext = createContext();// step: 1 create context
//step2: wrap all the child inside a provider
//step3:pass value
//step4:consumer k andar jaake consumer karlo
const Context = () => {
    const [user, setUser] = useState({name:"sand"})
  return (
    <div>
       <UserContext.Provider value={user}>
            <ChildA />
        </UserContext.Provider>     
    </div>
  )
}

export default Context
export {UserContext}

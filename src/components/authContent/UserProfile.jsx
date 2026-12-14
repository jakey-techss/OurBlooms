import React, { useContext } from 'react'
import { UserContext } from '../../services/UserContext'
import { logOut } from '../../services/auth'
import ResetPassword from './ResetPassword'

const UserProfile = () => {
  const { user, setUser } = useContext(UserContext)
  console.log(user)
  return (
    <div>
      <h1>{user.email}</h1>
      <button onClick={()=>{
        logOut()
        setUser(null)
      }}>Log Out</button>
      <ResetPassword/>
    </div>
  )
}

export default UserProfile
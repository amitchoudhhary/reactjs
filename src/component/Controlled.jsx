import React, { useState } from 'react'
import {useRef} from 'react'

const Controlled = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  let usernameHandler = (e)=>{
    setUsername(e.target.value)
  }

   let passwordHandler = (e)=>{
    setPassword(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("username:", username);
    console.log("Password:", password);
  }
  return (
    <div>
      <form action="">
        <label htmlFor="">username</label>
        <input className='border rounded' type="text" onChange={usernameHandler} placeholder='Enter your username' /><br /><br />
        <label htmlFor="">password</label>
        <input className='border rounded' type="password" onChange={passwordHandler} placeholder='Enter your password' /> <br /><br />
        <button onClick={handleSubmit} className='border rounded'>submit</button>
      </form>
    </div>
  )
}

export default Controlled

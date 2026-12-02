import React from 'react'
import {useRef} from 'react'

const Uncontrolled = () => {
  let usename = useRef()
  let password = useRef()
  let btnHandler = (e)=>{
    e.preventDefault()
    console.log(usename.current.value,password.current.value);
    
  }
  return (
    <div>
      <form action="">
        <label htmlFor="">username</label>
        <input ref={usename} className='border rounded' type="text" placeholder='Enter your username' /><br /><br />
        <label htmlFor="">password</label>
        <input ref={password} className='border rounded' type="password" placeholder='Enter your password' /> <br /><br />
        <button onClick={btnHandler} className='border rounded'>submit</button>
      </form>
    </div>
  )
}

export default Uncontrolled

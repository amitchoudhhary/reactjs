import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='bg-blue-100'>
      <ul className='flex justify-around items-center w-full h-10'>
        <li className='text-xl'><Link to="/">Home</Link></li>
        <li className='text-xl'><Link to="/about">About</Link></li>
        <li className='text-xl'><Link to="/contact">Contact</Link></li>
        <li className='text-xl'><Link to="/service">Service</Link></li>
        <li className='text-xl'><Link to="/login">Login</Link></li>
        <li className='text-xl '><Link className="hover:text-2xl hover:text-violet-600"
        to="/signup">Signup</Link></li>
      </ul>
    </div>
  )
}

export default NavBar

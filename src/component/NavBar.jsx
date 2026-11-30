import React from 'react'

const NavBar = () => {
  return (
    <div className='bg-blue-100'>
      <ul className='flex justify-around items-center w-full h-10'>
        <li className='text-xl'><a href="">Home</a></li>
        <li className='text-xl'><a href="">About</a></li>
        <li className='text-xl'><a href="">Contat</a></li>
        <li className='text-xl'><a href="">Service</a></li>
        <li className='text-xl'><a href="">Login</a></li>
        <li className='text-xl '><a className="hover:text-2xl hover:text-violet-600"
        href="">Signup</a></li>
      </ul>
    </div>
  )
}

export default NavBar

import React from 'react'
import { useContext } from 'react'
import { userContext } from '../App'
const Z = () => {
  let data = useContext(userContext)
  return (
    <div>
      <h1>Z componnent {data} </h1>
      <h1></h1>
    </div>
  )
}

export default Z

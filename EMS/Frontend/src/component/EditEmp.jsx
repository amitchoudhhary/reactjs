import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
const EditEmp = () => {
  let[employees,setEmployees] = useState([])
  let {id} = useParams()
  let getdata = async() => {
  let response = await axios.get(`http://localhost:3000/api/v1/emp/${id}`)
  
  }
  return (
    <div>
      edit emp
    </div>
  )
}

export default EditEmp
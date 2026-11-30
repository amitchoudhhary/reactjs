
import React, {useState,useEffect} from 'react'
import axios from 'axios'

const FetchData = () => {
  const[comments, setCommet] = useState([])

  const getComment = async()=>{
    let response = await axios.get('https://jsonplaceholder.typicode.com/comments')
    // console.log((response.data));
    setCommet(response.data)
  }
  useEffect(()=>{
    getComment()
  },[])
  return (
    <div>
      {
        comments.map((ele)=>{
          return(
            <div key={ele.id} className='xyz border rounded bg-blue-100 m-2'>
              <h2>{ele.id} {ele.name}</h2>
              <p>{ele.email}</p>
              <p>{ele.body}</p>
            </div>
          )
        })
      }
    </div>
  )
}

export default FetchData

import { useState } from "react"
const Counter = ()=>{
  let [count,setCount] = useState(0)
  return(
    <div>
      {count}<br></br>
      <button onClick={()=>{setCount(count + 1)}}>add</button>
      <button onClick={()=>{setCount(count - 1)}}>sub</button>
      <button onClick={()=>{setCount(0)}}>return</button>
    </div>
  )
}
export default Counter
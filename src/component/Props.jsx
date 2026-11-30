const Props = (obj)=>{
  console.log(obj);
  return(
    <div>
      <h1>this is props component to pass different data</h1>
      <h2>{obj.num}</h2> 
      {<h2>{obj.arr}</h2>}
      {/* {
        obj.arr.map((ele,ind)=>{
          return(
            <div key={ind}>
              <h1>{ele*ele}</h1>
            </div>
          )
        })
      } */}
    </div>
  )
}
export default Props
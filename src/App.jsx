import Nav from "./component/Nav"
import Home from "./component/Home"
import Footer from "./component/Footer"
import Props from "./component/Props"
import A from "./component/a"
import Counter from "./component/Counter"
import Card1 from "./component/Card1"
import "./App.css"
import NavBar from "./component/NavBar"
import FetchData from "./component/FetchData"
import Uncontrolled from "./component/Uncontrolled"
import Controlled from "./component/Controlled"
import { createContext } from "react"
import X from "./component/X"
export const userContext = createContext()
function App(){
  return(<div>
    <userContext.Provider value={"heloooo"}>
      <X></X>
    </userContext.Provider>
    {/* <Nav name="amit" age="21" ></Nav>
    <Home></Home>
    {/* //number, string, array, object, array of objecct, boolean, json */}
    {/* <Props num = {11}></Props>  
    <Props arr = {[10, 20, 20]}></Props>   */}
    {/* <Footer></Footer> */}
    {/* <A></A>
    {/* <Counter> </Counter> */}
    {/* <Card1></Card1> */}
    {/* <NavBar></NavBar> */}
    {/* <FetchData></FetchData> */}
    {/* <Uncontrolled></Uncontrolled> */}
    {/* <Controlled></Controlled> */}
  </div>
)}
export default App
import Nav from "./component/Nav"
import Home from "./component/Home"
import About from "./component/About"
import Contact from "./component/Contact"
import Service from "./component/Service"
import Login from "./component/Login"
import Signup from "./component/Signup"
import Footer from "./component/Footer"
import Props from "./component/Props"
import A from "./component/A"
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
import { BrowserRouter, Route, Routes } from "react-router-dom"
function App() {
  return (<div>
    <BrowserRouter>
    <NavBar></NavBar>
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/about" element={<About></About>}></Route>
      <Route path="/contact" element={<Contact></Contact>}></Route>
      <Route path="/service" element={<Service></Service>}></Route>
      <Route path="/login" element={<Login></Login>}></Route>
      <Route path="/signup" element={<Signup></Signup>}></Route>
    </Routes>
    </BrowserRouter>
    {/* <userContext.Provider value={"heloooo"}>
      <X></X>
    </userContext.Provider> */}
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
  )
}
export default App


import { useState } from "react";
import axios from "axios";

function Reg() {
  const[data,setdata]=useState(
    {
      username:"",
      email:"",
      password:""
    }
  )
const changename=(e)=>
{
setdata({...data,[e.target.name]:e.target.value})
}
const submit=async()=>
{
  try{
  const res=await axios.post("http://localhost:8080/reg",data)
  alert(res.data)
  }
  catch(xyz)
  {
    alert(xyz.response.data)  
  }

}
  return(
    <>
    <h1>iam app</h1>
    <input onChange={changename} name="username" placeholder="enter username" />
    <input onChange={changename} name="email" placeholder="enter email" />
    <input onChange={changename} name="password" placeholder="enter password" />
    <button onClick={submit}>register</button>
</>
  )
}
export default Reg;
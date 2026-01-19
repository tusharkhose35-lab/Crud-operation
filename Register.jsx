import React from 'react'

import { FaUserAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaMobileRetro } from "react-icons/fa6";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaAddressBook } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const Navigate=useNavigate()
  return (
    <div>
   
      <form action=" " style={{width:"40%" , height:"500px" , backgroundColor: "rgba(3, 219, 252, 0.9)" , color:"white",marginLeft:"400px"}}>

           <h1 style={{textAlign:"center",color:"black"}}>Register Form</h1>

        <label><FaUserAlt  style={{height:"20px", width:"10%",color:"black"}}/></label>
      <input style={{height:"30px" , margin:"12px 12px", padding:"8px" , width:"80%", backgroundColor:"white"}} type="text" name="name" placeholder="Enter your name here" required/>
      <br/>

      <label><MdEmail  style={{height:"20px", width:"10%",color:"black"}} /></label>
      <input style={{height:"30px" , margin:"12px 12px", padding:"8px" , width:"80%", backgroundColor:"white"}} type="text" name="email" placeholder="Enter your email here" required/>
      <br/>
     
      <label><FaMobileRetro  style={{height:"20px", width:"10%",color:"black"}} /></label>
      <input style={{height:"30px" , margin:"12px 12px", padding:"8px" , width:"80%",backgroundColor:"white"}} type="text" name="mobile" placeholder="Enter your mo no here" required/>
       <br/>

      <label><RiLockPasswordFill  style={{height:"20px", width:"10%",color:"black"}} /></label>
      <input style={{height:"30px" , margin:"12px 12px", padding:"8px" , width:"80%",backgroundColor:"white"}} type="text" name="password" placeholder="Enter your password here" required/>
      <br/>

      <label><FaAddressBook  style={{height:"20px", width:"10%",color:"black"}} /></label>
      <input style={{height:"30px" , margin:"12px 12px",  padding:"8px" , width:"80%",backgroundColor:"white"}} type="text" name="address" placeholder="Enter your address here" required/>

      <br/>
      <div>
        
        <span style={{color:"black"}}>  Already register? Login Here</span><button style={{backgroundColor:"black", color:"white", height:"20px"}} onClick={()=>Navigate("/login")}> Login</button>
      </div>

      <button style={{height:"40px",width:"90px" ,border:"2px solid black", marginLeft:"300px", color:"black", cursor: "pointer",fontSize: "18px",borderRadius: "10px",
}}>Submit</button>

      </form>
      
    </div>
  )
}

export default Register





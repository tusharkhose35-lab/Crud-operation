import React from 'react'
import { FaUserAlt } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate=useNavigate();
  return (
    <div>
      <form action="" style={{height:"400px", width:"500px", backgroundColor: "rgba(3, 219, 252, 0.9)" , color:"black",marginLeft:"400px"}}>

        <h1 style={{textAlign:"center"}}> Login Form</h1>

      <label><FaUserAlt style={{height:"20px", width:"10%",color:"black"}} /></label>
      <input  style={{height:"30px" , margin:"12px 20px", padding:"8px" , width:"80%", backgroundColor:"white"}} type="text" placeholder="Enter your username here" required/>
      <br/>
      <br/>

      <label><RiLockPasswordFill  style={{height:"20px", width:"10%",color:"black"}}/></label>
      <input  style={{height:"30px" , margin:"12px 20px", padding:"8px" , width:"80%", backgroundColor:"white"}} type="text" placeholder="enter your password here" required/>
      <br/>
      <br/>

      <div>
        <span style={{color:"black"}}>  donot have account? register here</span><button style={{backgroundColor:"black",color:"white"}} onClick={()=>navigate("/register")}>signup</button>
     
      
      </div>
    
      <br/>
     
        <button style={{height:"40px",width:"90px" ,border:"2px solid black", marginLeft:"200px", color:"black",fontSize: "18px", borderRadius: "10px",
cursor: "pointer",}}
 onClick={()=>navigate("/adduser")}>Login</button>
      


      </form>
      
    </div>
  )
}

export default Login

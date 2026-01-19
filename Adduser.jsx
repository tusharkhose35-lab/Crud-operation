
import { useState } from "react";
import { CgPassword } from "react-icons/cg";
import { FaRegAddressCard, FaUser } from "react-icons/fa";
import { MdEmail, MdSendToMobile } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { adduser } from './Service/api';


const Adduser = () => {
  const navigate = useNavigate();
  const[fullname , setFullName] = useState('');
  const[email , setEmail] = useState(' ');
  const[address , setAddress] = useState('');
  const[mobile, setMobile]= useState('');
  const[password , setPassword] = useState(' ');

  const handleAdduser=async(e)=>{
    e.preventDefault();
    const UserData ={fullname , email , mobile, address , password};
    await adduser(UserData)
    .then(res =>{
      console.log(res.data);
      setFullName('')
      setAddress('')
      setEmail('')
      setMobile('')
      setPassword('')
    })
    alert("successfully Added !")
    navigate("/userlist")
  }

  return (
    <form onSubmit={handleAdduser} style={{width:"80%" , height:"500px" , backgroundColor: "rgba(3, 219, 252, 0.9)", color:"black"}}>
          <h2 style={{textAlign:"center"}}>Add User</h2>
    <FaUser style={{height:"20px", width:"7%",color:"black"}}/>
    <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}}type="text" name="fullname" value={fullname} placeholder='Enter fullname' onChange={(e)=>setFullName(e.target.value)} required/>
          <br />
         <MdEmail style={{height:"20px", width:"7%",color:"black"}} />
         <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}} type="email" name="email" placeholder='Enter email' value={email}  onChange={(e)=>setEmail(e.target.value)} required/>
          <br /> 

          <MdSendToMobile  style={{height:"20px", width:"7%",color:"black"}}/>
          <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}} type="text" name="mobile" placeholder="Enter number"  value={mobile} onChange={(e)=>setMobile(e.target.value)} required/>
          <br />
         <FaRegAddressCard style={{marginBottom:"30px" , height:"20px",width:"7%",color:"black"}}/>
         <input style={{ height:"30px",margin:"12px 30px", padding:"8px" , width:"80%"}}  name="address" id="" cols="50" rows="5" placeholder='Descriptions'  value={address} onChange={(e)=>setAddress(e.target.value)} required/>
          <br /> 
         <CgPassword style={{height:"20px", width:"7%",color:"black"}} />
         <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}} type="password"  name="password" placeholder='Enter strong  password' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
          <br />
          
          <button  style={{height:"40px",width:"90px" ,border:"2px solid black", marginLeft:"500px", color:"black", cursor: "pointer",fontSize: "18px",borderRadius: "10px"}} type="submit">Submit</button>
          <div >
           <button onClick={()=>navigate("/login")}>Add User</button>
          </div>
        </form>
  )
}



    
  


export default Adduser

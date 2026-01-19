import React, { useState , useEffect } from 'react';
import {deleteuser, getAll} from "./Service/api"
import { useNavigate } from 'react-router-dom';


const Userlist = () => {
  const navigate=useNavigate()
  const[data , setData]=useState([]);
  useEffect(()=>{
    fetchData ();
  },[data])
   const fetchData=async()=>{
    await getAll()
    .then(result =>
      setData(result.data)
    )
  }
  const handledelete=async(id)=>{
    await deleteuser(id);
    fetchData();
  }

  return (
    <>
  
    <table    style={{
          width: "80%",
          margin: "40px auto",
          backgroundColor: "pink",
          color: "black",
          borderCollapse: "collapse",
          textAlign: "center"
        }} >
        <thead>
          <tr style={{ backgroundColor: "#ffb6c1" }}>
            <th style={{border: "1px solid black", padding: "10px"}} >id</th>
            <th style={{border: "1px solid black", padding: "10px"}}>Name</th>
            <th style={{border: "1px solid black", padding: "10px"}}>Email</th>
            <th style={{border: "1px solid black", padding: "10px"}}>Mobile</th>
            <th style={{border: "1px solid black", padding: "10px"}}>address</th>
            <th style={{border: "1px solid black", padding: "10px"}}>Password</th>
            <th style={{border: "1px solid black", padding: "10px"}}>Action</th>
            
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr key={user.id}>
              <td style={{border: "1px solid black", padding: "8px"}}>{user.id}</td>
              <td style={{border: "1px solid black", padding: "8px"}}>{user.fullname}</td>
              <td style={{border: "1px solid black", padding: "8px"}}>{user.email}</td>
               <td style={{border: "1px solid black", padding: "8px"}}>{user.mobile}</td>
               <td style={{border: "1px solid black", padding: "8px"}}>{user.address}</td>
                <td style={{border: "1px solid black", padding: "8px"}}>{user.password}</td>
                <td>
                  <button style={{ backgroundColor: "red", color: "white",border: "none",padding: "5px 10px",marginRight: "5px",cursor: "pointer"}} onClick={()=>handledelete(user.id)}>delete</button>
                  <button  style={{ backgroundColor: "green",color: "white", border: "none",padding: "5px 10px",cursor: "pointer"}}onClick={()=>navigate(`/update/${user.id}`)}>update</button>
                </td>
                
             
            </tr>
          ))}


      
      </tbody>
    </table>
      
    </>
  )
}

export default Userlist

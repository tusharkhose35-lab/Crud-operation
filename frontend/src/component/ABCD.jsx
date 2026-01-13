import React from 'react'

const ABCD = () => {
  const cars=[
    {
    name: "thar",
    type: "4 wheller",
    price:"500",
    color:"black",
  }
  ,
  {
    name : "ather",
    type:"2 wheelwr",
    price:"400",
    color:"blue",
    
  }


  ]
  
  return (
    <>
    <ul>{
      cars.map((item ,id)=>(
        <p key={id}>
          <li>{item.name}</li>
        </p>
      ))}
      
    </ul>
     
      
    </>
  )
}

export default ABCD

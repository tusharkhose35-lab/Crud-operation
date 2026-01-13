import React from 'react'
import Child from './component/Child.jsx';


const App1 = () => {
    const handlemessage =()=>{
    alert("hello from parent component");
  };
  return (
    <div>
        <Child onButtonClick={handlemessage}/>
      
    </div>
  )
}

export default App1

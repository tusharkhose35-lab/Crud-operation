import {useNavigate} from 'react-router-dom'


const Counter1 = () => {
  const Navigate =useNavigate();
  return (
    <div>
      <button onClick={()=>Navigate("/data")}>hello</button>
      
    </div>
  )
}
 
export default Counter1

import {useNavigate} from 'react-router-dom'

const Counter = () => {
  const Navigate =useNavigate();
  return (
    <div>
      <button onClick={()=>Navigate("/counter1")}>Counter1</button>
    </div>
  )
}

export default Counter

import {useReducer} from 'react'
const initialState={
    name:" ",
    email:" ",
    password:" ",
}
 const reducer =(state , action)=>{
    switch(action.type){
        case "SET_NAME":
            return{...state ,name: action.payload}
        case "SET_EMAIL":
            return{...state ,email: action.payload}
        case "SET_PASSWORD":
            return{...state ,password: action.payload}
  default : initialState;
        }  
 }


const Hookas1 = () => {
     const[state , dispatch]=useReducer(reducer,initialState)
  return (
    <div>
        <form action="">
            Name:<input type="text" placeholder="Enter name" value={state.name}required></input>
            <br/>
             Email:<input type="text" placeholder="Enter email" value={state.email}required></input>
             <br/>
              Password:<input type="text" placeholder="Enter password" value={state.password}required></input>

        </form>
       
      
    </div>
  )
}

export default Hookas1

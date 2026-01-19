import{BrowserRouter as Router ,Routes, Route} from 'react-router-dom'
import Register from './Component/Register'
import Login from './Component/Login'
import Dashboard from './Component/Dashboard'

import Adduser from './Component/Adduser'
import Userlist from './Component/Userlist'
import UpdateUser from './Component/UpdateUser'






const App = () => {
  return (
    
  

    
   <Router>
    <Routes>
      <Route path="/" element={<Register/>}/>
     <Route path="/login" element={<Login/>}/>
       <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/userlist" element={<Userlist/>}/>
    <Route path="/update/:id" element={<UpdateUser/>}/>
    <Route path="/adduser" element={<Adduser/>}/>
     
    </Routes>
   </Router>
  
 
   
  
  
  

  )
  
}

export default App




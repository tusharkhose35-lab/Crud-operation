import { useEffect, useState } from "react";
import { FaUser, FaMobileRetro } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaAddressCard } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById, updateuser } from "./Service/api";

const UpdateUser = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const res = await getUserById(id);
      setFullname(res.data.fullname);
      setEmail(res.data.email);
      setAddress(res.data.address);
      setMobile(res.data.mobile);
      setPassword(res.data.password);
    };
    fetchUser();
  }, [id]);

  const handleUpadate = async (e) => {
    e.preventDefault();
    const users = { fullname, email, mobile, address, password };
    await updateuser(id, users);
    navigate("/Userlist");
  };

  return (
    <form className="form" onSubmit={handleUpadate}style={{width:"80%" , height:"500px" , backgroundColor: "rgba(3, 219, 252, 0.9)", color:"black"}}>
      <h1 style={{textAlign:"center"}}>Update User</h1>

      <FaUser id="icon"  style={{height:"20px", width:"7%",color:"black"}} />
      <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}}value={fullname} onChange={(e) => setFullname(e.target.value)} />

      <MdEmail id="icon" style={{height:"20px", width:"7%",color:"black"}} />
      <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}}value={email} onChange={(e) => setEmail(e.target.value)} />

      <FaAddressCard id="icon" style={{height:"20px", width:"7%",color:"black"}} />
      <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}} value={address} onChange={(e) => setAddress(e.target.value)} />

      <FaMobileRetro id="icon" style={{height:"20px", width:"7%",color:"black"}} />
      <input style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}} value={mobile} onChange={(e) => setMobile(e.target.value)} />

      <RiLockPasswordFill id="icon"  style={{height:"20px", width:"7%",color:"black"}} />
      <input  style={{height:"30px" , margin:"12px 30px", padding:"8px" , width:"80%"}}type="password" value={password} onChange={(e) => setPassword(e.target.value)}  />

      <button  style={{height:"40px",width:"90px" ,border:"2px solid black", marginLeft:"500px", color:"black", cursor: "pointer",fontSize: "18px",borderRadius: "10px"}}type="submit">Submit</button>
    </form>
  );
};

export default UpdateUser;

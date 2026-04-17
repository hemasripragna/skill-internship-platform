import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar(){

const navigate = useNavigate();
const location = useLocation();

const [user,setUser] = useState(null);

useEffect(()=>{

const loggedUser = JSON.parse(localStorage.getItem("user"));
setUser(loggedUser);

},[location]);   // updates whenever page changes

const handleLogout = ()=>{

localStorage.removeItem("user");

alert("Logged out successfully");

navigate("/");

};

return(

<div
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
backgroundColor:"#0b3d91",
padding:"12px 40px",
color:"white"
}}
>

<h2 style={{cursor:"pointer"}} onClick={()=>navigate("/")}>
Skill Internship Finder
</h2>

<div style={{display:"flex",alignItems:"center",gap:"25px"}}>

<span style={{cursor:"pointer"}} onClick={()=>navigate("/")}>
Home
</span>

<span style={{cursor:"pointer"}} onClick={()=>navigate("/about")}>
About
</span>

{/* BEFORE LOGIN → Profile Image */}

{!user && (

<img
src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
alt="profile"
style={{
width:"40px",
height:"40px",
borderRadius:"50%",
cursor:"pointer"
}}
onClick={()=>navigate("/login")}
/>

)}

{/* AFTER LOGIN → First Letter */}

{user && (

<>
<div
style={{
width:"40px",
height:"40px",
borderRadius:"50%",
backgroundColor:"#0b3d91",
display:"flex",
alignItems:"center",
color:"white",
justifyContent:"center",
fontWeight:"bold",
fontSize:"18px"
}}
>
{user.email.charAt(0).toUpperCase()}
</div>

<button
onClick={handleLogout}
style={{
backgroundColor:"white",
color:"Darkblue",
border:"none",
textalign:"right",
padding:"6px 14px",
borderRadius:"20px",
cursor:"pointer"
}}
>
Logout
</button>
</>

)}

</div>

</div>

);

}

export default Navbar;
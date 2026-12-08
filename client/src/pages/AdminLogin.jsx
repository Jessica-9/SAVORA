import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin(){
    const [email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const navigate=useNavigate();

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
           const res=await fetch("https://savora-jessica-9.vercel.app/api/admin/login",{
            method:"POST",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                email,
                password})
            
           });
           const data=await res.json();
           if(!res.ok){
            throw new Error(data.message)
           }
           sessionStorage.setItem("adminToken",data.token);
           navigate("/admin/dashboard");
           console.log("Success");


        }
        catch(err){
            console.log(err.message);
        }
    };

    return<>
    <div className="admin-login-page">  
        <h2 className="login-title">Admin Login</h2>
        <form className="login-form" onSubmit={handleSubmit}>
            <input type="email" placeholder="Enter admin email" required
            value={email}
            onChange={(e)=>setEmail (e.target.value)}/>
            <input type="password"  placeholder="Enter password" required
            value={password}
            onChange={(e)=>setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    </div>    
    </>
}
export default AdminLogin;
import { useNavigate } from "react-router-dom";
import {useState,useEffect} from "react";

function AdminDashboard(){
    const navigate=useNavigate();
    const [totalMenu,setTotalMenu]=useState(0);
    const [availableItems,setAvailableItems]=useState(0);
    const [totalMessages,setTotalMessages]=useState(0);

    useEffect(()=>{
       fetch("https://savora-jessica-9.vercel.app/api/menu")
       .then((res)=>res.json())
        .then((data)=>{
        setTotalMenu(data.data.length);
        setAvailableItems(data.data.filter((item)=>
            item.isAvailable === true).length
        );
    })
      .catch((err)=>console.log(err));

       fetch("https://savora-jessica-9.vercel.app/api/contact",
       { headers:{
            "Authorization":`Bearer ${sessionStorage.getItem("adminToken")}`
       }})
        .then((res)=>res.json())
        .then((data)=>{
            setTotalMessages(data.data.length);
        })
        .catch((err)=>console.log(err));
    },[]);


    return<>
   <div className="admin-dashboard">
    <h2 >Admin Dashboard</h2>
    <p>Welcome back!!!</p>
    
   
    <div className="dashboard-stats">
        <div className="stat-card" >
            <h3>Total Menu Items</h3>
            <p>{totalMenu}</p>
         </div> 

          <div className="stat-card" >
            <h3>Available Items</h3>
            <p>{availableItems}</p>
         </div> 


          <div className="stat-card" >
            <h3>Total Messages</h3>
            <p>{totalMessages}</p>
         </div> 
            
     
    </div>
  
    <div className="dashboard-actions">
    <button className="dashboard-btn" onClick={()=> navigate('/menu')}>Manage Menu</button>

    <button className="dashboard-btn" onClick={()=>navigate('/admin/messages')}>View Customer Message</button>
    </div>
    </div>
    </>
}
export default AdminDashboard;
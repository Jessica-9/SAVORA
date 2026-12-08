
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminMessages() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate=useNavigate();
    useEffect(() => {
        const fetchContacts = async () => {
            try {
                const res = await fetch("https://savora-jessica-9.vercel.app/api/contact",{
                    headers:{
                        Authorization:`Bearer ${sessionStorage.getItem("adminToken")}`
                    }
                });

                if (!res.ok) {
                    throw new Error("Failed to fetch messages");
                }

                const data = await res.json();

                setContacts(data.data);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        };

        fetchContacts();
    }, []);


    const handleDelete= async (id)=>{
        setError("");
         const confirmDelete = window.confirm(
            "Are you sure you want to delete this message?");
            if(!confirmDelete)
            {
                return;
            }
        try{
          const res= await  fetch (`https://savora-jessica-9.vercel.app/api/contact/${id}`,{
            method:"DELETE",
            headers:{
            Authorization:`Bearer ${sessionStorage.getItem("adminToken")}`
            }
           })

           const data=await res.json();
            
          
                    if(!res.ok){
                        throw new Error(data.message)
                    }

        setContacts((prevContacts) =>
            prevContacts.filter((contact) => contact._id !== id)
        );
           
                        console.log("Message deleted successfully",data);
                        
                }
                   
        catch(err){
            setError(err.message);
          
        }
    };


    const handleLogout=async()=>{
        sessionStorage.removeItem("adminToken");
        navigate("/admin/login");
    }

    return (
        <div className="admin-messages">
            <h2>Customer Messages</h2>
            <button className="logout-btn" onClick={handleLogout}  >Logout</button>

            {loading && <p>Loading messages...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && contacts.length === 0 && (
                <p>No messages found.</p>
            )}

            <div className="messages-container" >
                {contacts.map((contact) => (
                    <div>
                        <h3>{contact.name}</h3>
                        <p><strong>Email:</strong> {contact.email}</p>
                        <p><strong>Subject:</strong> {contact.subject}</p>
                        <p><strong>Message:</strong> {contact.message}</p>
                        <small>
                            Received: {new Date(contact.createdAt).toLocaleString()}
                        </small>
                        <br/>
                        <button
                            className="delete-message-btn"
                            onClick={() => handleDelete(contact._id)}
                        >
                            Delete Message
                        </button>
                        
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminMessages;




import { useState, useEffect } from "react";

function Menu() {
    const [menuItems, setMenuItems] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const isAdmin=!!sessionStorage.getItem("adminToken");
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        image: ""
    });

    const [selectedCategory, setSelectedCategory] = useState("All");
    const [editingItem, setEditingItem] = useState(null);
    const [loading, setLoading] = useState(true);

    const filteredMenu =
        selectedCategory === "All"
            ? menuItems
            : menuItems.filter(
                (item) => item.category === selectedCategory
            );
    const [error,setError]=useState("");
    const[success,setSuccess]=useState("");
    useEffect(() => {
        fetch("https://savora-jessica-9.vercel.app/api/menu")
            .then((res) =>{
                if(!res.ok){
                    throw new Error("Failed to fetch menu items");
                }
            return res.json();
            })
            .then((data) => {
                setMenuItems(data.data);
            })
            .catch((err) => {
                console.log(err);
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const url = editingItem
            ? `https://savora-jessica-9.vercel.app/api/menu/${editingItem}`
            : "https://savora-jessica-9.vercel.app/api/menu/add";

        const method = editingItem ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                "Authorization":`Bearer ${sessionStorage.getItem("adminToken")}`
            },
            body: JSON.stringify({
                ...formData,
                price: Number(formData.price)
            })
        })
            .then(async (res) => {
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message || "Something went wrong");
                }

                return data;
            })
            .then((data) => {
                console.log("Data is sent", data);

                if (editingItem) {
                    setMenuItems((prevItems) =>
                        prevItems.map((item) =>
                            item._id === editingItem ? data.data : item
                        )
                    );
                } else {
                    setMenuItems((prevItems) => [...prevItems, data.data]);
                }
                if (editingItem) {
                        setSuccess("Menu item updated successfully!");
                    } else {
                        setSuccess("Menu item added successfully!");
                    }

                setEditingItem(null);

                setFormData({
                    name: "",
                    description: "",
                    price: "",
                    category: "",
                    image: ""
                });

                setShowForm(false);
            })
            .catch((err) => {
                console.log("Error:", err);
                setError(err.message);
                setSuccess(null);

            });
    };

    const handleEdit = (item) => {
        setFormData({
            name: item.name,
            description: item.description,
            price: item.price,
            category: item.category,
            image: item.image || ""
        });

        setShowForm(true);
        setEditingItem(item._id);
    };

    const handleDelete = (id) => {

        setError("");
        setSuccess("");

        fetch(`https://savora-jessica-9.vercel.app/api/menu/${id}`, {
            method: "DELETE",
            headers:{
                "Authorization":`Bearer ${sessionStorage.getItem("adminToken")}`
            }
        })
            .then(async(res)=>{
                const data = await res.json();

             
                 if(!res.ok){
                    throw new Error(data.message || "Failed to delete menu item");
                }
                return data;
            })
            .then((data) => {
                console.log("Item deleted", data);

                setMenuItems((prevItems) =>
                    prevItems.filter((item) => item._id !== id)
                );
            setSuccess("Menu item deleted successfully!");
            })
        
            .catch((err) => {
                console.log("Error:", err);
                setError(err.message);
                setSuccess("");
            });
        
    };

    const handleAvailability = (item) => {

        setError("");
        setSuccess("");

        fetch(`https://savora-jessica-9.vercel.app/api/menu/${item._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization":`Bearer ${sessionStorage.getItem("adminToken")}`
            },
            body: JSON.stringify({
                isAvailable: !item.isAvailable
            })
        })
             .then(async(res)=>{
                const data = await res.json();
                if(!res.ok){
                    throw new Error(data.message || "Failed to update availability");
                }
                return data;
            })
            .then((data) => {
                console.log("Availability updated", data);

           
                setMenuItems((prevItems) =>
                    prevItems.map((i) =>
                        i._id === item._id ? data.data : i
                    )
                );
                 setSuccess(
                item.isAvailable?"Menu item marked as unavailable":"Menu item marked as available"
            );
            })
           
            .catch((err) => {
                console.log("Error:", err);
                setError(err.message);
                setSuccess("");
            });
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingItem(null);

        setFormData({
            name: "",
            description: "",
            price: "",
            category: "",
            image: ""
        });
    };

    return (
        <div className="menu-page">

            <h2 className="menu-title">Our Menu</h2>
            <p className="menu-description">
                Discover our delicious dishes
            </p>
            {success && <p className="success-message">{success}</p>}
            {error && <p className="error-message">{error}</p>}
           
            <div className="category-buttons">
            <button
                className={selectedCategory === "All" ? "category-btn active" : "category-btn"}
                onClick={() => setSelectedCategory("All")}
            >
                All
            </button>

            <button
                className={selectedCategory === "Breakfast" ? "category-btn active" : "category-btn"}
                onClick={() => setSelectedCategory("Breakfast")}
            >
                Breakfast
            </button>

            <button
                className={selectedCategory === "Lunch" ? "category-btn active" : "category-btn"}
                onClick={() => setSelectedCategory("Lunch")}
            >
                Lunch
            </button>

            <button
                className={selectedCategory === "Dinner" ? "category-btn active" : "category-btn"}
                onClick={() => setSelectedCategory("Dinner")}
            >
                Dinner
            </button>
            </div>

            <div className="menu-container">

                {loading ? (
                    <p>Loading menu items...</p>
                ) : error?(
                    <p>{error}</p>
                ):
                
                
                filteredMenu.length > 0 ? (

                    filteredMenu.map((item) => (
                        <div key={item._id} className="menu-card">

                            <img
                                src={item.image || "default-image.jpg"}
                                alt={item.name}
                            />

                            <h3 className="menu-item-name">{item.name}</h3>
                            <p className="menu-item-description">  {item.description}</p>
                            <p className="menu-item-price">₹{item.price}</p>
                            <p className="menu-item-category">{item.category}</p>

                            <p className={item.isAvailable ? "available" : "not-available"}>
                                {item.isAvailable ? "Available" : "Not Available"}
                            </p>

                            {isAdmin && (<button className="edit-btn" onClick={() => handleEdit(item)}>
                                Edit
                            </button>)}

                            {isAdmin && (<button className="delete-btn" onClick={() => handleDelete(item._id)}>
                                Delete
                            </button>)}

                          { isAdmin && ( <button className="availability-btn" onClick={() => handleAvailability(item)}>
                                {!item.isAvailable
                                    ? "Mark as Available"
                                    : "Mark as Unavailable"}
                            </button>)}

                        </div>
                    ))

                ) : (
                    <p>
                        {selectedCategory === "All"
                            ? "No menu items available."
                            : `No items available in ${selectedCategory}.`}
                    </p>
                )}

            </div>
           
           {isAdmin && (
            <button
                className="add-menu-btn"
                onClick={() => {
                    setFormData({
                        name: "",
                        description: "",
                        price: "",
                        category: "",
                        image: ""
                    });

                    setEditingItem(null);
                    setShowForm(true);
                }}
            >
                Add Menu
            </button>
           )}

            { isAdmin && showForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                    <h3>
                        {editingItem ? "Edit Menu item" : "Add a new Menu item"}
                    </h3>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            required
                            placeholder="Enter item name"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                        />

                        <input
                            type="text"
                            required
                            placeholder="Enter item description"
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({ ...formData, description: e.target.value })
                            }
                        />

                        <input
                            type="number"
                            required
                            min="1"
                            placeholder="Enter item price"
                            value={formData.price}
                            onChange={(e) =>
                                setFormData({ ...formData, price: e.target.value })
                            }
                        />

                        <input
                            type="text"
                            required
                            placeholder="Enter item category"
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({ ...formData, category: e.target.value })
                            }
                        />

                        <input
                            type="text"
                            placeholder="Enter item image URL"
                            value={formData.image}
                            onChange={(e) =>
                                setFormData({ ...formData, image: e.target.value })
                            }
                        /><br/>

                        <button type="submit">
                            {editingItem ? "Update" : "Submit"}
                        </button>

                        <button type="button" onClick={handleCancel}>
                            Cancel
                        </button>

                    </form>

                    <div>
                        <h3>Preview</h3>
                        <p>Name: {formData.name}</p>
                        <p>Description: {formData.description}</p>
                        <p>Price: {formData.price}</p>
                        <p>Category: {formData.category}</p>
                        <p>Image URL: {formData.image}</p>

                        {formData.image && (
                            <img src={formData.image} alt={formData.name} />
                        )}
                    </div>
                    </div>
                </div>
            )}
            

        </div>
    );
}

export default Menu;

import { useState, useEffect } from "react";
import { request } from "../api.js";

function Admin({ user }) {
    const [dishes, setDishes] = useState([]);
    const [messages, setMessages] = useState([]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [error, setError] = useState("");

    let isAdmin = user != null && user.role == "admin";

    async function loadData() {
        setDishes(await request("/api/dishes"));
        setMessages(await request("/api/messages"));
    }

    useEffect(() => {
        if (isAdmin) {
            loadData();
        }
    }, []);


    function chooseImage(event) {
        let file = event.target.files[0];
        if (!file) {
            return;
        }
        if (file.size > 1000000) {
            setError("The image is too big (1 MB maximum).");
            event.target.value = "";
            setImage("");
            return;
        }
        let reader = new FileReader();
        reader.onload = () => {
            setImage(reader.result);
            setError("");
        };
        reader.readAsDataURL(file);
    }

    async function addDish(event) {
        event.preventDefault();
        setError("");
        if (image == "") {
            setError("Please choose an image.");
            return;
        }
        try {
            await request("/api/dishes", "POST", { name, description, price, image });
            event.target.reset();
            setName("");
            setDescription("");
            setPrice("");
            setImage("");
            loadData();
        } catch (err) {
            setError(err.message);
        }
    }

    async function deleteDish(id) {
        await request("/api/dishes/" + id, "DELETE");
        loadData();
    }

    if (!isAdmin) {
        return (
            <section className="page_section">
                <h1><span>Admin</span></h1>
                <p>Only the admin can see this page.</p>
            </section>
        );
    }

    return (
        <section className="page_section">
            <h1>Admin <span>Panel</span></h1>

            <h2>Add a dish</h2>
            <form onSubmit={addDish}>
                <label>Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

                <label>Description</label>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />

                <label>Price ($)</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />

                <label>Image</label>
                <input type="file" accept="image/*" onChange={chooseImage} />
                {image != "" && <img src={image} alt="Preview" className="preview" />}

                <button type="submit" className="btn">Add</button>
                <p className="error">{error}</p>
            </form>

            <h2>Dishes</h2>
            {dishes.map((dish) => (
                <div className="cart_row" key={dish.id}>
                    <span>{dish.name} - ${dish.price}</span>
                    <button className="btn" onClick={() => deleteDish(dish.id)}>Delete</button>
                </div>
            ))}

            <h2>Messages</h2>
            {messages.length == 0 && <p>No messages yet.</p>}
            {messages.map((m) => (
                <div className="message_box" key={m.id}>
                    <strong>{m.name}</strong> ({m.email}) - {m.subject}
                    <p>{m.message}</p>
                </div>
            ))}
        </section>
    );
}

export default Admin;

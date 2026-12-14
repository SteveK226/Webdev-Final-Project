import { useState, useEffect } from "react";
import { request } from "../api.js";

function Menu({ addToCart }) {
    const [dishes, setDishes] = useState([]);
    const [message, setMessage] = useState("Loading the menu...");

    useEffect(() => {
        request("/api/dishes")
            .then((data) => {
                setDishes(data);
                setMessage("");
            })
            .catch((error) => setMessage(error.message));
    }, []);

    return (
        <section className="page_section">
            <h1>Our <span>Specials</span></h1>
            <p>Pick your favorite dish of the day.</p>
            <p>{message}</p>

            <div className="cards">
                {dishes.map((dish) => (
                    <div className="card" key={dish.id}>
                        <img src={dish.image.startsWith("data:") ? dish.image : "/images/" + dish.image} alt={dish.name} />
                        <h3>{dish.name}</h3>
                        <p>{dish.description}</p>
                        <p className="price">${dish.price}</p>
                        <button className="btn" onClick={() => addToCart(dish)}>Order</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Menu;

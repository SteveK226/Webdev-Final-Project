import { useState } from "react";
import { Link } from "react-router-dom";
import { request } from "../api.js";

function Cart({ cart, user, removeFromCart, clearCart }) {
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price;
    }

    async function checkout() {
        setMessage("");
        setError("");

        if (cart.length == 0) {
            setError("Your cart is empty.");
            return;
        }
        if (user == null) {
            setError("Please log in to order.");
            return;
        }

        try {
            await request("/api/orders", "POST", { items: cart.map((dish) => dish.id) });
            clearCart();
            setMessage("Thank you for your order!");
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <section className="page_section">
            <h1>Your <span>Cart</span></h1>

            {cart.length == 0 && <p>Your cart is empty.</p>}

            {cart.map((dish, index) => (
                <div className="cart_row" key={index}>
                    <span>{dish.name} - ${dish.price}</span>
                    <button className="btn" onClick={() => removeFromCart(index)}>Remove</button>
                </div>
            ))}

            <p className="total">Total: ${total}</p>
            <button className="btn" onClick={checkout}>Checkout</button>
            <button className="btn btn_light" onClick={clearCart}>Clear Cart</button>

            {message != "" && <p className="success">{message}</p>}
            {error != "" && <p className="error">{error} {user == null && <Link to="/login">Login</Link>}</p>}
        </section>
    );
}

export default Cart;

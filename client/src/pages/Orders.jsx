import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { request } from "../api.js";

function Orders({ user }) {
    const [orders, setOrders] = useState([]);
    const [message, setMessage] = useState("Loading your orders...");

    useEffect(() => {
        if (user == null) {
            return;
        }
        request("/api/orders")
            .then((data) => {
                setOrders(data);
                setMessage(data.length == 0 ? "You have no orders yet." : "");
            })
            .catch((error) => setMessage(error.message));
    }, []);

    if (user == null) {
        return (
            <section className="page_section">
                <h1>My <span>Orders</span></h1>
                <p>Please <Link to="/login">log in</Link> to see your orders.</p>
            </section>
        );
    }

    return (
        <section className="page_section">
            <h1>My <span>Orders</span></h1>
            <p>{message}</p>

            {orders.map((order) => (
                <div className="cart_row" key={order.id}>
                    <span>
                        Order #{order.id}: {JSON.parse(order.items).map((item) => item.name).join(", ")}
                    </span>
                    <strong>${order.total}</strong>
                </div>
            ))}
        </section>
    );
}

export default Orders;

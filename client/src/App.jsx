import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import Chef from "./pages/Chef.jsx";
import Reviews from "./pages/Reviews.jsx";
import Contact from "./pages/Contact.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Orders from "./pages/Orders.jsx";
import Admin from "./pages/Admin.jsx";

function App() {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

    const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    function addToCart(dish) {
        setCart([...cart, dish]);
        alert(dish.name + " was added to your cart.");
    }

    function removeFromCart(index) {
        setCart(cart.filter((dish, i) => i != index));
    }

    function clearCart() {
        setCart([]);
    }

    function login(data) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    }

    return (
        <div id="app">
            <Navbar user={user} cartCount={cart.length} logout={logout} />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu addToCart={addToCart} />} />
                    <Route path="/chef" element={<Chef />} />
                    <Route path="/reviews" element={<Reviews />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route
                        path="/cart"
                        element={<Cart cart={cart} user={user} removeFromCart={removeFromCart} clearCart={clearCart} />}
                    />
                    <Route path="/login" element={<Login login={login} />} />
                    <Route path="/register" element={<Register login={login} />} />
                    <Route path="/orders" element={<Orders user={user} />} />
                    <Route path="/admin" element={<Admin user={user} />} />
                </Routes>
            </main>
            <hr />
            <Footer />
        </div>
    );
}

export default App;

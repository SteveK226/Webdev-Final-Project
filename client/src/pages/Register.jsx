import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { request } from "../api.js";

function Register({ login }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function send(event) {
        event.preventDefault();
        try {
            let data = await request("/api/register", "POST", { name, email, password });
            login(data);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <section className="page_section">
            <h1><span>Register</span></h1>

            <form onSubmit={send}>
                <label>Name</label>
                <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />

                <label>Email</label>
                <input type="text" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />

                <label>Password (6 characters or more)</label>
                <input type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />

                <button type="submit" className="btn">Register</button>
                <p className="error">{error}</p>
                <p>Already have an account? <Link to="/login">Login</Link></p>
            </form>
        </section>
    );
}

export default Register;

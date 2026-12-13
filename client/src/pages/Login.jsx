import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { request } from "../api.js";

function Login({ login }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function send(event) {
        event.preventDefault();
        try {
            let data = await request("/api/login", "POST", { email, password });
            login(data);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <section className="page_section">
            <h1><span>Login</span></h1>

            <form onSubmit={send}>
                <label>Email</label>
                <input type="text" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />

                <label>Password</label>
                <input type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />

                <button type="submit" className="btn">Login</button>
                <p className="error">{error}</p>
                <p>No account? <Link to="/register">Register</Link></p>
            </form>
        </section>
    );
}

export default Login;

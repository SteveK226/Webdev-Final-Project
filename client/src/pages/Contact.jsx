import { useState } from "react";
import { request } from "../api.js";

function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [result, setResult] = useState("");
    const [isError, setIsError] = useState(false);

    async function send(event) {
        event.preventDefault();

        if (name == "" || email == "" || subject == "" || message == "") {
            setIsError(true);
            setResult("Please fill in all the fields.");
        } else if (email.indexOf("@") < 0 || email.indexOf(".") < 0) {
            setIsError(true);
            setResult("Please enter a valid email.");
        } else {
            try {
                await request("/api/messages", "POST", { name, email, subject, message });
                setIsError(false);
                setResult("Thank you " + name + "! Your message was sent.");
                setName("");
                setEmail("");
                setSubject("");
                setMessage("");
            } catch (error) {
                setIsError(true);
                setResult(error.message);
            }
        }
    }

    return (
        <section className="page_section">
            <h1>Contact <span>Us</span></h1>
            <p>Send us a message and we will answer you soon.</p>

            <form onSubmit={send}>
                <label>Name</label>
                <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />

                <label>Email</label>
                <input type="text" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />

                <label>Subject</label>
                <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                    <option value="">Choose</option>
                    <option value="order">Order</option>
                    <option value="question">Question</option>
                    <option value="feedback">Feedback</option>
                </select>

                <label>Message</label>
                <textarea rows="5" placeholder="Your message" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>

                <button type="submit" className="btn">Send</button>
                <p className={isError ? "error" : "success"}>{result}</p>
            </form>
        </section>
    );
}

export default Contact;

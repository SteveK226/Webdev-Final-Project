import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer_container">
                <div className="footer_col">
                    <div className="logo">
                        <Link to="/"> Food <span>Xpress</span></Link>
                    </div>
                    <p>
                        Experience the finest flavors and highest quality ingredients in every dish we serve.
                    </p>
                </div>
                <div className="footer_col">
                    <h3>Quick Links</h3>
                    <ul className="footer_links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/menu">Menu</Link></li>
                        <li><Link to="/chef">Chef</Link></li>
                        <li><Link to="/reviews">Reviews</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                    </ul>
                </div>
                <div className="footer_col">
                    <h3>Opening Hours</h3>
                    <ul className="footer_links">
                        <li>Mon - Fri: 10am - 10pm</li>
                        <li>Saturday: 11am - 11pm</li>
                        <li>Sunday: Closed</li>
                    </ul>
                </div>
                <div className="footer_col">
                    <h3>Contact</h3>
                    <ul className="footer_links">
                        <li>Dakar, Senegal</li>
                        <li>+221 77 000 00 00</li>
                        <li>test@foodxpress.com</li>
                        <li><Link to="/contact">Send us a message</Link></li>
                    </ul>
                </div>
            </div>
            <div className="footer_bar">
                <p>&copy; 2026 FoodXpress. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;

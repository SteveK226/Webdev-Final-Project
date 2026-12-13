import { Link, NavLink } from "react-router-dom";

function Navbar({ user, cartCount, logout }) {
    return (
        <header>
            <nav>
                <div className="nav_header">
                    <div className="logo">
                        <Link to="/"> Food <span>Xpress</span></Link>
                    </div>
                </div>
                <ul className="nav_links">
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/menu">Menu</NavLink></li>
                    <li><NavLink to="/chef">Chef</NavLink></li>
                    <li><NavLink to="/reviews">Reviews</NavLink></li>
                    <li><NavLink to="/contact">Contact us</NavLink></li>
                </ul>

                <div className="nav_btn">
                    {user == null && <Link to="/login" className="btn btn_light">Login</Link>}

                    {user != null && user.role == "admin" && <Link to="/admin" className="btn btn_light">Admin</Link>}
                    {user != null && <Link to="/orders" className="btn btn_light">My orders</Link>}
                    {user != null && <button className="btn btn_light" onClick={logout}>Logout</button>}

                    <Link to="/cart" className="btn">Cart ({cartCount})</Link>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;

import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar">
            <h1 className="nini">NiNi</h1>
            <div className="links">
                <Link to="/Sign in" className="nav-link">Sign in</Link>
                <Link to="/Sign in" className="nav-link">Registration</Link>
                <button to="/Sign in" className="sell">SELL</button>
            </div>
        </nav>
    );
}

export default Navbar;
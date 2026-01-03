import { NavLink } from "react-router-dom";
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">Squad<span>Mate</span></div>
            <ul className="navbar-links">
                <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
                <li><NavLink to="/lobbies" className={({ isActive }) => isActive ? 'active' : ''}>Lobbies</NavLink></li>
                <li><NavLink to="/scout" className={({ isActive }) => isActive ? 'active' : ''}>Scout</NavLink></li>
                <li><NavLink to="/friends" className={({ isActive }) => isActive ? 'active' : ''}>Friends</NavLink></li>
                <li><NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>Profile</NavLink></li>
            </ul>
        </nav>
    );
}

export default Navbar;

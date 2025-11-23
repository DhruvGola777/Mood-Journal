import { NavLink } from "react-router-dom"
const Navbar = () => {
    return (
        <div>
            <nav>
                <li>Mood Journal</li>
                <ul>
                <NavLink className={(e) => { return e.isActive ? "selected" : "" }} to="/" style={{ textDecoration: 'none' }}><li>Home</li></NavLink>
                <NavLink className={(e) => { return e.isActive ? "selected" : "" }} to="/Saved_notes" style={{ textDecoration: 'none' }}><li>Saved Notes</li></NavLink>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar

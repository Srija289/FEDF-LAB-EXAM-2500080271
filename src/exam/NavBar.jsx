import { Link } from "react-router-dom";
import "./exam.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>Department Portal</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/registration">Registration</Link>
        <Link to="/users">Users</Link>
        <Link to="/api">API Demo</Link>
        <Link to="/notfound">Page Not Found</Link>
      </div>

    </nav>
  );
}

export default Navbar;
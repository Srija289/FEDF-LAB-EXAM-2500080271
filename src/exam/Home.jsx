import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">

      <h1>Department Management System</h1>

      <p>Manage department registrations and view department data.</p>

      <Link to="/registration">
        <button>Add Department</button>
      </Link>

    </div>
  );
}

export default Home;
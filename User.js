
import { Outlet, Link } from "react-router-dom";
function Users() {
  return (
    <div>
      <h1>Users Page</h1>

      <Link to="profile">Go to Profile</Link>

      <Outlet /> {/* Nested route renders here */}
    </div>
  );
}

export default Users;
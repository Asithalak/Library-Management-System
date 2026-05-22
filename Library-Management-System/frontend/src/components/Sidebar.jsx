import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/books">Books</Link>
      <Link to="/users">Users</Link>
      <Link to="/borrow-history">Borrow History</Link>
    </aside>
  );
}

export default Sidebar;

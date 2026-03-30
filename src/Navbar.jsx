import { Link } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { ProductContext } from "./ProductContext";

function Navbar() {

  const { logout, user } = useContext(AuthContext);
  const { cart } = useContext(ProductContext);

  return (
    <ul className="navbar">

      <li><Link className="link" to="/">Home</Link></li>
      <li><Link className="link" to="/todo">Todo</Link></li>
      <li><Link className="link" to="/product">Product</Link></li>
      <li><Link className="link" to="/order">Orders</Link></li>

      {/* 🛒 Cart Count */}
      <li>
        <Link className="link" to="/cart">
          Cart ({cart.length})
        </Link>
      </li>

      {/* 👤 Username */}
      <li className="username">
        {user?.username}
      </li>

      {/* 🔓 Logout */}
      <li>
        <button onClick={logout}>Logout</button>
      </li>

    </ul>
  );
}

export default Navbar;
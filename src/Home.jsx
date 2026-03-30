import { Link } from "react-router-dom";
import "./Home.css";
import { useAuth } from "./useAuth";
import {
  FaTasks,
  FaBox,
  FaShoppingCart,
  FaClipboardList,
  FaBell,
} from "react-icons/fa";

function Home() {
  const { user } = useAuth();

  // 🔹 Replace with API later
  const stats = [
    { icon: <FaClipboardList />, value: 5, label: "Orders" },
    { icon: <FaShoppingCart />, value: 3, label: "Cart Items" },
  ];

  const notifications = [
    "New product added",
    "Order shipped",
  ];

  const modules = [
    { path: "/todo", icon: <FaTasks />, title: "Todo", desc: "Manage tasks" },
    { path: "/product", icon: <FaBox />, title: "Products", desc: "Browse items" },
    { path: "/order", icon: <FaClipboardList />, title: "Orders", desc: "Track orders" },
    { path: "/cart", icon: <FaShoppingCart />, title: "Cart", desc: "View cart" },
  ];

  return (
    <div className="home-container">

      {/* 👤 Header */}
      <div className="home-header">
        <h1>Welcome, {user?.username}</h1>
        <p className="subtitle">Dashboard overview</p>
      </div>

      {/* 📊 Stats */}
      <div className="stats">
        {stats.map((item, index) => (
          <div className="stat-box" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      {/* 🔔 Notifications */}
      <div className="notification-box">
        <div className="notification-header">
          <FaBell />
          <h3>Notifications</h3>
        </div>

        {notifications.length === 0 ? (
          <p className="empty">No new notifications</p>
        ) : (
          <ul>
            {notifications.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        )}
      </div>

      {/* 🎨 Modules */}
      <div className="home-grid">
        {modules.map((mod, index) => (
          <Link to={mod.path} className="home-card" key={index}>
            <div className="card-icon">{mod.icon}</div>
            <h3>{mod.title}</h3>
            <p>{mod.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
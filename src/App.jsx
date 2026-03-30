//  import Ecomm from "./ecomm";

//  import Finance from "./finance";


// function App() {
//   return (
//     <div>
//       <Ecomm />
//     </div>
//   );
// }

// export default App;
// import "./Ecomm.css";
// import Header from "./Header";
// import Section from "./Section";
// import Section2 from "./Section2";
// import Section3 from "./Section3";
// import Footer from "./Footer";
// function App() {
//   return (
//     <div className="container">
//       <Header />
//       <Section />
//       <Section2 />
//       <Section3 />
//       <Footer />
//     </div>
//   );
// }
// export default App;

// import "./Ecomm.css";
// import Eheader from "./Eheader";
// import Product from  "./Product"
// import Cart from "./Cart";
// function App() {
//   return (
//     <div className="container">
//       <Eheader />
//       <Product />
//       <Cart />
//     </div>
//   );
// }
// export default App
// 
import './App.css'
import Navbar from './Navbar';
import Home from './Home';
import Products from './Products';
import Order from './Order';
import Cart from './Cart';
import Todo from './Todo';
import { Routes, Route, Navigate } from 'react-router-dom';  
import PageNotFound from './PageNotFound';
import Login from './Login';
import Signup from './Signup';
import PrivateRoute from './PrivateRoute';

import { AuthContext } from "./AuthContext";
import { ProductProvider } from "./ProductContext";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function App() {

  // 🔹 User state (persisted)
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const navigate = useNavigate();

  // 🔐 Login
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    navigate("/", { replace: true });
  };

  // 🔓 Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>

      {/* ✅ Product (Cart) Context */}
      <ProductProvider>

        {/* Navbar only if logged in */}
        {user && <Navbar />}

        <Routes>

          {/* 🔒 Auth Routes */}
          <Route 
            path='/login' 
            element={user ? <Navigate to="/" /> : <Login />} 
          />

          <Route 
            path='/signup' 
            element={user ? <Navigate to="/" /> : <Signup />} 
          />

          {/* 🔒 Protected Routes */}
          <Route path="/" element={
            <PrivateRoute><Home /></PrivateRoute>
          }/>

          <Route path="/todo" element={
            <PrivateRoute><Todo /></PrivateRoute>
          }/>

          <Route path="/product" element={
            <PrivateRoute><Products /></PrivateRoute>
          }/>

          <Route path="/order" element={
            <PrivateRoute><Order /></PrivateRoute>
          }/>

          <Route path="/cart" element={
            <PrivateRoute><Cart /></PrivateRoute>
          }/>

          {/* 404 */}
          <Route path="*" element={<PageNotFound />} />

        </Routes>

      </ProductProvider>
    </AuthContext.Provider>
  );
}

export default App;
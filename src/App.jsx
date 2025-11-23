import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import CartPage from "./pages/CartPage";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./slices/authSlice";
import PrivateRoute from "./components/PrivateRoute";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import Product from "./pages/admin/Product";
export default function App() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  return (
    <BrowserRouter>
      <nav style={{display: "flex", gap: 20, padding: 20}}>
        <Link to="/">Trang chủ</Link>
        <Link to="/products">Sản phẩm</Link>
        <Link to="/cart">Giỏ hàng</Link>
        {user ? (
  <>
    <span>Xin chào, {user.email}</span>
    <button onClick={() => dispatch(logout())}>Logout</button>
  </>
) : (
  <Link to="/login">Login</Link>
)}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile"  element={<PrivateRoute>
                                        <Profile />
                                        </PrivateRoute>} />
        <Route path="/" element={<Home />} />
        <Route 
              path="/admin" 
              element={
              <AdminRoute>
              <AdminDashboard />
              </AdminRoute>
              }
        />
        <Route
              path="/admin/products"
              element={
              <AdminRoute>
              <Product />
              </AdminRoute>
            }
        />
      </Routes>
    </BrowserRouter>
  );
}

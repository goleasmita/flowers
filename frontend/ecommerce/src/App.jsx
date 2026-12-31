import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./Auth/Register";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./Auth/Login";
import PrivateRoute from "./pages/routes/PrivateRoute";
import UserDashboard from "./pages/User/UserDashboard";
import AdminRoute from "./pages/routes/AdminRoute";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminLayout from "./pages/Admin/AdminLayout";
import Products from "./pages/Admin/Products";
import Users from "./pages/Admin/Users";
import Orders from "./pages/Admin/Orders";
import AllProducts from "./pages/User/AllProducts";
import ProductDetails from "./pages/User/ProductDetails";
import Cart from "./pages/User/Cart";
import OrderDetails from "./pages/Orders/OrderDetails";
import MyOrders from "./pages/Orders/MyOrders";
import CheckOut from "./pages/Orders/CheckOut";
import WishList from "./pages/User/WishList";
import OurStory from "./pages/OurStory/OurStory";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ourstory" element={<OurStory />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/allproducts" element={<AllProducts />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/checkout" element={<CheckOut />} />
          <Route path="/wishlist" element={<WishList />} />

          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route
            path="/dashboard/user"
            element={
              <PrivateRoute>
                <UserDashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="users" element={<Users />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

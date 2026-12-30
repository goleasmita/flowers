import React from "react";
import { NavLink } from "react-router-dom";
import "./admin.css";

export default function AdminMenu() {
  return (
    <div className="admin-menu shadow-lg">
      <div className="admin-menu-header">
        <h4>Admin Panel</h4>
      </div>

      <div className="list-group list-group-flush">
        <NavLink
          to="/dashboard/admin"
          end
          className="list-group-item menu-link">
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/admin/products"
          className="list-group-item menu-link">
          📦 Products
        </NavLink>

        <NavLink
          to="/dashboard/admin/orders"
          className="list-group-item menu-link">
          🛒 Orders
        </NavLink>

        <NavLink
          to="/dashboard/admin/users"
          className="list-group-item menu-link">
          👥 Users
        </NavLink>
      </div>
    </div>
  );
}

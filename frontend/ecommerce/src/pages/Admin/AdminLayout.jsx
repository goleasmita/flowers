import React from "react";
import AdminMenu from "./AdminMenu";
import { Outlet } from "react-router-dom";
import "./admin.css";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3">
            <div className="admin-sidebar">
              <AdminMenu />
            </div>
          </div>

          <div className="col-lg-9">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

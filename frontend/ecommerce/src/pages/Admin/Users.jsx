import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Modal, Button } from "react-bootstrap";

export default function Users() {
  const [users, setUsers] = useState([]);
  const { token } = useSelector((state) => state.auth);
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState(0);
  const [password, setPassword] = useState("");

  const getUsers = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) {
      getUsers();
    }
  }, [token]);

  const handleEdit = (user) => {
    setId(user._id);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setAddress(user.address);
    setRole(user.role);
    setShow(true);
  };

  const updateUser = async () => {
    try {
      const { data } = await axios.put(
        `${import.meta.env.VITE_API}/users/${id}`,
        {
          name,
          email,
          phone,
          address,
          role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        getUsers();
        setShow(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const { data } = await axios.delete(
        `${import.meta.env.VITE_API}/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (data.success) {
        getUsers();
      }
    } catch (error) {
      console.log(error);
    }
  };

  //create user

  const createUser = async () => {
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API}/users`,
        {
          name,
          email,
          password,
          phone,
          address,
          role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        getUsers();
        setShow(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>All Users</h2>

          <button
            className="btn btn-primary"
            onClick={() => {
              setId("");
              setName("");
              setEmail("");
              setPassword("");
              setPhone("");
              setAddress("");
              setRole(0);
              setShow(true);
            }}>
            Add User
          </button>
        </div>
        <table className="table  table-bordered table-hover">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">address</th>
              <th scope="col">Role</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td>@{user.role === 1 ? "Admin" : "User"}</td>

                <td className="d-flex justify-content-evenly">
                  <button
                    onClick={() => handleEdit(user)}
                    className="px-3 btn btn-success">
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(user._id)}
                    className="px-3 btn btn-danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <input
            type="text"
            className="form-control mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
          />

          <input
            type="email"
            className="form-control mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />

          {id === "" && (
            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          )}

          <input
            type="text"
            className="form-control mb-3"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
          />

          <input
            type="text"
            className="form-control mb-3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address"
          />

          <select
            className="form-select"
            value={role}
            onChange={(e) => setRole(Number(e.target.value))}>
            <option value={0}>User</option>
            <option value={1}>Admin</option>
          </select>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>

          <Button variant="primary" onClick={id ? updateUser : createUser}>
            {id ? "Update" : "Create"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

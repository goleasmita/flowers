import axios from "axios";
import React, { useEffect, useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import "./product.css";

export default function Products() {
  const { token, user } = useSelector((state) => state.auth);

  console.log("Token:", token);
  console.log("User:", user);

  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [photo, setPhoto] = useState(null);

  const [show, setShow] = useState(false);

  const getProducts = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_PRODUCT}/`);

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // create products

  const createProduct = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("quantity", quantity);
      formData.append("category", category);
      formData.append("photo", photo);

      const { data } = await axios.post(
        `${import.meta.env.VITE_API_PRODUCT}/create`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        alert("Product Created");

        getProducts(); // Refresh the product list

        // Clear the form
        setName("");
        setDescription("");
        setPrice("");
        setQuantity("");
        setCategory("");
        setPhoto(null);

        setShow(false);
      }
    } catch (error) {
      console.log(error.response);
      console.log(error.response?.data);
    }
  };

  //update
  const [id, setId] = useState("");
  const handleEdit = (product) => {
    setId(product._id);
    setName(product.name);
    setDescription(product.description);
    setCategory(product.category);
    setPrice(product.price);
    setQuantity(product.quantity);
    setPhoto(null);

    setShow(true);
  };

  const updateProduct = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("quantity", quantity);
      formData.append("category", category);

      if (photo) {
        formData.append("photo", photo);
      }

      const { data } = await axios.put(
        `${import.meta.env.VITE_API_PRODUCT}/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        alert("Product Updated");

        getProducts();

        setId("");
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
        setQuantity("");
        setPhoto(null);

        setShow(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  //delete
  const deleteProduct = async (id) => {
    try {
      const { data } = await axios.delete(
        `${import.meta.env.VITE_API_PRODUCT}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        alert("Product Deleted");

        setProducts((prevProducts) =>
          prevProducts.filter((product) => product._id !== id),
        );
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div className="container">
        <div className=" mb-4">
          <div className="page-header d-flex justify-content-between">
            <div>
              <h2 className="page-title">Product Management</h2>
              <p className="page-subtitle">
                Manage all your products from one place.
              </p>
            </div>

            <button
              className="add-product-btn"
              onClick={() => {
                setId("");
                setName("");
                setDescription("");
                setCategory("");
                setPrice("");
                setQuantity("");
                setPhoto(null);

                setShow(true);
              }}>
              + Add Product
            </button>
          </div>
        </div>

        <div className="product-table-card">
          <table className="table product-table text-center align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Description</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product, index) => (
                <tr key={product._id}>
                  <td>{index + 1}</td>

                  <td>
                    <div className="product-image-container">
                      <img
                        className="product-image"
                        src={
                          product.photo?.startsWith("http")
                            ? product.photo
                            : `/uploads/${product.photo}`
                        }
                        alt={product.name}
                      />
                    </div>
                  </td>

                  <td>{product.name}</td>

                  <td>{product.description}</td>

                  <td>{product.category}</td>

                  <td>₹{product.price}</td>

                  <td>{product.quantity}</td>

                  <td className="text-center align-middle">
                    <div className="d-flex justify-content-center align-items-center gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleEdit(product)}>
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteProduct(product._id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton className="product-modal-header">
          <Modal.Title className="text-white">
            {" "}
            {id ? "Update Product" : "Add Product"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <input
            type="file"
            className="form-control"
            onChange={(e) => setPhoto(e.target.files[0])}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>

          <Button
            className="save-product-btn"
            onClick={id ? updateProduct : createProduct}>
            {id ? "Update Product" : "Save Product"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

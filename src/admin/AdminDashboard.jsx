import { useState, useContext } from "react";
import { message } from "antd";
import { ShopContext } from "../context/ShopContext";
import "../data/styles/admin.css";
import Cart from "../pages/Cart"; // import cart component

export default function AdminDashboard() {
  const { allProducts, addProduct, updateProduct, deleteProduct } =
    useContext(ShopContext);

  const [form, setForm] = useState({
    id: null,
    name: "",
    price: "",
    image: ""
  });

  const isEditing = Boolean(form.id);

  const resetForm = () => {
    setForm({ id: null, name: "", price: "", image: "" });
  };

  const handleSubmit = () => {
    if (!form.name || !form.price || !form.image) {
      message.warning("Please fill all fields");
      return;
    }

    const productData = {
      id: form.id ?? Date.now(),
      name: form.name,
      price: Number(form.price),
      image: form.image,
      category: "others",
      inStock: true
    };

    if (isEditing) {
      updateProduct(productData);
      message.success("Product updated");
    } else {
      addProduct(productData);
      message.success("Product added");
    }

    resetForm();
  };

  const handleEdit = (product) => {
    setForm({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
  };

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>

      {/* FORM */}
      <div className="admin-form">
        <input
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <button onClick={handleSubmit}>
          {isEditing ? "Update Product" : "Add Product"}
        </button>

        {isEditing && (
          <button className="cancel-btn" onClick={resetForm}>
            Cancel
          </button>
        )}
      </div>

      {/* PRODUCT LIST */}
      <div className="admin-list">
        {allProducts.length === 0 && <p>No products added yet</p>}

        {allProducts.map((p) => (
          <div key={p.id} className="admin-item">
            <img src={p.image} alt={p.name} />
            <div>
              <h4>{p.name}</h4>
              <p>₹{p.price}</p>
            </div>

            <div className="admin-actions">
              <button onClick={() => handleEdit(p)}>Edit</button>
              <button onClick={() => deleteProduct(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* CART COMPONENT FOR ADMIN */}
      <div className="admin-cart-section" style={{ marginTop: "2rem" }}>
        <h3>Cart Preview (Admin)</h3>
        <Cart /> {/* This mounts the cart so + / - buttons work */}
      </div>
    </div>
  );
}

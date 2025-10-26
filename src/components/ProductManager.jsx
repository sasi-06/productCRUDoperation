import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./ProductManager.css";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", category: "", price: "", stock: "" });
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    const res = await api.get("/");
    setProducts(res.data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await api.put(`/${editId}`, form);
      setEditId(null);
    } else {
      await api.post("/", form);
    }
    setForm({ name: "", category: "", price: "", stock: "" });
    fetchProducts();
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, category: p.category, price: p.price, stock: p.stock });
    setEditId(p._id);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/${id}`);
    fetchProducts();
  };

  return (
    <div className="container">
      <h1>📦 Product Inventory</h1>

      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} required />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      <table>
        <thead>
          <tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id} className={p.stock < 10 ? "low-stock" : ""}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>₹{p.price}</td>
              <td>{p.stock}</td>
              <td>
                <button className="edit" onClick={() => handleEdit(p)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductManager;

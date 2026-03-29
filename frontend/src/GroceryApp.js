import React, { useEffect, useState } from "react";
import "./App.css";

function GroceryApp() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:8080/api/products";

  const fetchItems = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setItems(data));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const item = { name, quantity, price };

    if (editId) {
      fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      }).then(() => {
        setEditId(null);
        fetchItems();
      });
    } else {
      fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      }).then(fetchItems);
    }

    setName("");
    setQuantity("");
    setPrice("");
  };

  const handleEdit = (item) => {
    setName(item.name);
    setQuantity(item.quantity);
    setPrice(item.price);
    setEditId(item.id);
  };

  const handleDelete = (id) => {
    fetch(`${API}/${id}`, {
      method: "DELETE"
    }).then(fetchItems);
  };

  return (
    <div className="container">
      <h1>🛒 Grocery Management System</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Item Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          placeholder="Quantity"
          type="number"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          required
        />

        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Update Item" : "Add Item"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>₹{item.price}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GroceryApp;
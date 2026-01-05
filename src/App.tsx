import { useState, useEffect } from "react";
import type { Product } from "./types/product";

export default function App() {
  const [view, setView] = useState<"list" | "card">("list");

  // Search
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Products
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Laptop", price: 55000, category: "Electronics", stock: 10 },
    { id: 2, name: "Chair", price: 3000, category: "Furniture", stock: 5 },
    { id: 3, name: "Shoes", price: 2000, category: "Fashion", stock: 20 },
  ]);

  // Form state
  const [form, setForm] = useState<Product>({
    id: 0,
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<number | null>(null);

  // Debounce
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(t);
  }, [search]);

  // Filter
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Validation
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name) e.name = "Name is required";
    if (!form.category) e.category = "Category is required";
    if (!form.price || form.price <= 0) e.price = "Valid price required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Add / Update
  const handleSubmit = () => {
    if (!validate()) return;

    if (editingId) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingId ? { ...form } : p))
      );
    } else {
      setProducts((prev) => [
        ...prev,
        { ...form, id: Date.now() },
      ]);
    }

    setForm({ id: 0, name: "", price: 0, category: "", stock: 0, description: "" });
    setEditingId(null);
    setErrors({});
  };

  // Edit
  const handleEdit = (p: Product) => {
    setForm(p);
    setEditingId(p.id);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>Product Management System</h2>
      <p style={{ color: "#666" }}>
        Frontend Assignment – Product CRUD, Search & Pagination
      </p>

      {/* FORM */}
      <h3>{editingId ? "Edit Product" : "Add Product"}</h3>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <input
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <input
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={(e) => setForm({ ...form, stock: e.target.value })}
      />


      <textarea
        placeholder="Description (optional)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <button onClick={handleSubmit}>
        {editingId ? "Update Product" : "Add Product"}
      </button>

      <hr />

      {/* SEARCH */}
      <input
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TOGGLE */}
      <div>
        <button onClick={() => setView("list")}>List View</button>
        <button onClick={() => setView("card")}>Card View</button>
      </div>

      {/* LIST */}
      {view === "list" ? (
        <table border={1} width="100%">
          <thead>
            <tr>
              <th>Name</th><th>Price</th><th>Category</th><th>Stock</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td>
                  <button onClick={() => handleEdit(p)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
          {filteredProducts.map((p) => (
            <div key={p.id} style={{ border: "1px solid #ccc", padding: 10 }}>
              <h4>{p.name}</h4>
              <p>{p.price}</p>
              <p>{p.category}</p>
              <button onClick={() => handleEdit(p)}>Edit</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

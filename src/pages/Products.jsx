import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  getProducts,
  addProduct,
  deleteProduct,
  updateProduct,
  getCategories
} from "../services/api";

export default function Products({ setUser }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [catFilter, setCatFilter] = useState("All");
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    unit: ""
  });

  

  // ✅ FETCH PRODUCTS
  const fetchProducts = async () => {
    const data = await getProducts();

    const updated = data.map(p => ({
      ...p,
      status: p.stock < 10 ? "low" : p.status || "active"
    }));

    setProducts(updated);
  };
const fetchCategories = async () => {
  const data = await getCategories();

  // only active categories
  const active = data.filter(c => c.status !== "inactive");

  setCategories(active);
};
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // ✅ SAVE (ADD + UPDATE)
  const handleSave = async () => {
    if (!form.name || !form.price || !form.stock) {
      alert("Fill all fields");
      return;
    }

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    };

    if (editId) {
      await updateProduct(editId, payload);
    } else {
      await addProduct(payload);
    }

    fetchProducts();
    setShowModal(false);
    setEditId(null);

    setForm({
      name: "",
      category: "",
      price: "",
      stock: "",
      unit: ""
    });
  };

  // ✅ SOFT DELETE
  const handleDelete = async (id) => {
    await deleteProduct(id); // backend sets status = inactive
    fetchProducts();
  };

  // ✅ FILTER
  const filtered = products.filter(p =>
    p.status !== "inactive" &&
    (catFilter === "All" ||
      p.category?.toLowerCase() === catFilter.toLowerCase()) &&
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout setUser={setUser}>
      <div className="page-content">

        <div className="page-title">Products</div>
        <div className="page-subtitle">
          Manage your farm product catalog
        </div>

        <div className="table-card">

          {/* HEADER */}
          <div className="table-header">
            <div className="table-actions">

              {/* SEARCH */}
              <input
                className="input search-input"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              {/* FILTER */}
          <div className="filter-bar">
  <button
    className={`filter-chip ${catFilter === "All" ? "active" : ""}`}
    onClick={() => setCatFilter("All")}
  >
    All
  </button>

  {categories.map(c => (
    <button
      key={c.categoryId}
      className={`filter-chip ${
        catFilter === c.categoryName ? "active" : ""
      }`}
      onClick={() => setCatFilter(c.categoryName)}
    >
      {c.categoryName}  {/* ✅ FIX */}
    </button>
  ))}
</div>

              {/* ADD BUTTON */}
              <button
                className="btn btn-primary"
                onClick={() => {
                  setForm({
                    name: "",
                    category: "",
                    price: "",
                    stock: "",
                    unit: ""
                  });
                  setEditId(null);
                  setShowModal(true);
                }}
              >
                + Add Product
              </button>

            </div>
          </div>

          {/* TABLE */}
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Unit</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>

                    <td>{p.name}</td>

                    <td>
                      <span className="badge badge-blue">
                        {p.category}
                      </span>
                    </td>

                    <td>₹{p.price}</td>

                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        {p.stock}
                        <div className="progress-wrap" style={{ width: 60 }}>
                          <div
                            className="progress-bar"
                            style={{
                              width: `${Math.min(p.stock * 5, 100)}%`
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td>{p.unit}</td>

                    <td>
                      <span className={`badge ${
                        p.status === "active"
                          ? "badge-green"
                          : p.status === "low"
                          ? "badge-red"
                          : "badge-gray"
                      }`}>
                        {p.status}
                      </span>
                    </td>

                  <td style={{ display: "flex", gap: "8px" }}>
                      <button
                        className="btn btn-sm"
                      onClick={() => {
  setForm({
    name: p.name,
    category: p.category,
    price: p.price,
    stock: p.stock,
    unit: p.unit
  });
  setEditId(p.id);
  setShowModal(true);
}}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(p.id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* MODAL */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal">

              <div className="modal-header">
                <h2>{editId ? "Edit Product" : "Add Product"}</h2>
                <button onClick={() => setShowModal(false)}>✖</button>
              </div>

              <div className="modal-body">

                <label>Name</label>
                <input
                  className="input"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />

                <label>Category</label>
               <select
  className="input"
  value={form.category}
  onChange={e => setForm({ ...form, category: e.target.value })}
>
  <option value="">Select Category</option>

  {categories.map(c => (
    <option key={c.categoryId} value={c.categoryName}>
      {c.categoryName}
    </option>
  ))}
</select>

                <label>Price</label>
                <input
                  className="input"
                  type="number"
                  value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })}
                />

                <label>Stock</label>
                <input
                  className="input"
                  type="number"
                  value={form.stock}
                  onChange={e => setForm({ ...form, stock: e.target.value })}
                />

                <label>Unit</label>
                <input
                  className="input"
                  value={form.unit}
                  onChange={e => setForm({ ...form, unit: e.target.value })}
                />

              </div>

              <div className="modal-footer">
                <button
                  className="btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-primary"
                  onClick={handleSave}
                >
                  {editId ? "Update" : "Save"}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}
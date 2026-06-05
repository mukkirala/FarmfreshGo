import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { getCategories,addCategory,deleteCategory,updateCategory } from "../services/api";
export default function Category({ setUser }) { 
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [editId, setEditId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    
    const [form, setForm] = useState({
        CategoryName: "",
        CategoryDescription: "",
        Location: "",
      });

const fetchCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSave = async () => {
    if (!form.CategoryName || !form.CategoryDescription || !form.Location) {
      alert("Fill all fields");
      return;
    }
    const payload = {
        ...form,
      };
    if (editId !== null) {
      await updateCategory(editId, payload);
    } else {
      await addCategory(payload);
    }   
    fetchCategories();
    setShowModal(false);
    setEditId(null);
    setForm({
        CategoryName: "",
        CategoryDescription: "",
        Location: "",
      });
  };

  const handleDelete = async (id) => {
    await deleteCategory(id);
    fetchCategories();
}
const filtered = categories.filter(c =>
  c.status !== "inactive" &&   // 🔥 THIS IS THE MISSING LINE
  (
    (c.categoryName || "").toLowerCase().includes(search.toLowerCase()) ||
    (c.categoryDescription || "").toLowerCase().includes(search.toLowerCase()) ||
    (c.location || "").toLowerCase().includes(search.toLowerCase())
  )
);

return (
    <Layout setUser={setUser}>
      <div className="page-content">

        <div className="page-title">Categories</div>
        <div className="page-subtitle">
           Manage your farm Category catalog
         </div>

        <div className="table-card">

          {/* HEADER */}
          <div className="table-header">
            <div className="table-actions">

             {/* SEARCH */}
              <input
                className="input search-input"
                placeholder="Search categories..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

           {/* FILTER */}
              

               {/* ADD BUTTON */}
            <button
                className="btn btn-primary"
                onClick={() => {
                  setForm({
                    CategoryName: "",
                    CategoryDescription: "",
                    Location: ""
                  });
                  setEditId(null);
                  setShowModal(true);
                }}
              >
                + Add Category
              </button>

          </div>
           </div>

        {/* TABLE */}
       <div style={{ overflowX: "auto" }}>
           <table>
             <thead>
            <tr>
                 <th>Name</th>
                    <th>Description</th>
                    <th>Location</th>
                  <th>Actions</th>
                </tr>
             </thead>

             <tbody>
                 {filtered.map(c => (
                  <tr key={c.categoryId}>

                 <td>{c.categoryName}</td>
                 <td>{c.categoryDescription}</td>

                    <td>{c.location}</td>

                 <td style={{ display: "flex", gap: "8px" }}>
                     <button
                        className="btn btn-sm"
                      onClick={() => {
 setForm({
  CategoryName: c.categoryName,
  CategoryDescription: c.categoryDescription,
  Location: c.location
});
  setEditId(c.categoryId);
  setShowModal(true);
}}
                   >
                        Edit
                   </button>

                     <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(c.categoryId)}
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
                <h2>{editId ? "Edit Category" : "Add Category"}</h2>
                <button onClick={() => setShowModal(false)}>✖</button>
              </div>

              <div className="modal-body">

                <label>Name</label>
                <input
                  className="input"
             value={form.CategoryName}
onChange={e => setForm({ ...form, CategoryName: e.target.value })}
                />

             <label>Description</label> 
           <input
                  className="input"
                 value={form.CategoryDescription}
onChange={e => setForm({ ...form, CategoryDescription: e.target.value })}
                />

                <label>Location</label> 
                <input
                  className="input"
                  value={form.Location}
                  onChange={e => setForm({ ...form, Location: e.target.value })}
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
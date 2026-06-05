import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getProducts } from "../services/api";

export default function Inventory({ setUser }) {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // LOAD PRODUCTS
  const fetchProducts = async () => {

    const data = await getProducts();

    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // SEARCH FILTER
  const filtered = products.filter(p =>
    p.name?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        {/* TITLE */}
        <div className="page-title">
          Inventory
        </div>

        <div className="page-subtitle">
          Manage product stock
        </div>

        <div className="table-card">

          {/* SEARCH */}
          <div style={{ marginBottom: 20 }}>

            <input
              className="input"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

          </div>

          {/* TABLE */}
          <table>

            <thead>

              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Unit</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {filtered.map(p => (

                <tr key={p.id}>

                  {/* PRODUCT */}
                  <td>{p.name}</td>

                  {/* CATEGORY */}
                  <td>

                    <span className="badge badge-blue">
                      {p.category}
                    </span>

                  </td>

                  {/* STOCK */}
                  <td>

                    <div style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "center"
                    }}>

                      {p.stock}

                      <div
                        className="progress-wrap"
                        style={{ width: 80 }}
                      >

                        <div
                          className="progress-bar"
                          style={{
                            width: `${Math.min(p.stock * 5, 100)}%`,
                            background:
                              p.stock <= 5
                                ? "#ef4444"
                                : "#22c55e"
                          }}
                        />

                      </div>

                    </div>

                  </td>

                  {/* UNIT */}
                  <td>{p.unit}</td>

                  {/* STATUS */}
                  <td>

                    <span
                      className={`badge ${
                        p.stock <= 5
                          ? "badge-red"
                          : "badge-green"
                      }`}
                    >

                      {p.stock <= 5
                        ? "Low Stock"
                        : "In Stock"}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}
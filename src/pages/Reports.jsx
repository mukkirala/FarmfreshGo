import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import {
  getSales,
  getProducts,
  getAnimals,
  getCategories
} from "../services/api";

export default function Reports({ setUser }) {

  // ACTIVE TAB
  const [activeTab, setActiveTab]
    = useState("sales");

  // DATA
  const [sales, setSales]
    = useState([]);

  const [products, setProducts]
    = useState([]);

  const [animals, setAnimals]
    = useState([]);

  const [categories, setCategories]
    = useState([]);

  // LOAD DATA
  const loadData = async () => {

    const salesData =
      await getSales();

    const productData =
      await getProducts();

    const animalData =
      await getAnimals();

    const categoryData =
      await getCategories();

    setSales(salesData);

    setProducts(productData);

    setAnimals(animalData);

    setCategories(categoryData);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        {/* HEADER */}
        <div
          style={{
            marginBottom: "25px"
          }}
        >

          <div className="page-title">
            Reports Dashboard
          </div>

          <div
            style={{
              color: "#64748b",
              marginTop: "5px"
            }}
          >
            View complete farm analytics
          </div>

        </div>

        {/* TABS */}
        <div style={styles.tabs}>

          <button
            style={
              activeTab === "sales"
                ? styles.activeTab
                : styles.tab
            }

            onClick={() =>
              setActiveTab("sales")
            }
          >
            Sales Report
          </button>

          <button
            style={
              activeTab === "products"
                ? styles.activeTab
                : styles.tab
            }

            onClick={() =>
              setActiveTab("products")
            }
          >
            Product Report
          </button>

          <button
            style={
              activeTab === "stock"
                ? styles.activeTab
                : styles.tab
            }

            onClick={() =>
              setActiveTab("stock")
            }
          >
            Low Stock
          </button>

          <button
            style={
              activeTab === "animals"
                ? styles.activeTab
                : styles.tab
            }

            onClick={() =>
              setActiveTab("animals")
            }
          >
            Animal Report
          </button>

          <button
            style={
              activeTab === "category"
                ? styles.activeTab
                : styles.tab
            }

            onClick={() =>
              setActiveTab("category")
            }
          >
            Category Report
          </button>

        </div>

        {/* SALES REPORT */}
        {activeTab === "sales" && (

          <div className="table-card">

            <div style={styles.sectionHeader}>

              <h2>
                Sales Report
              </h2>

              <button
                className="btn btn-primary"
              >
                Export
              </button>

            </div>

            <table>

              <thead>

                <tr>

                  <th>Invoice</th>

                  <th>Customer</th>

                  <th>Date</th>

                  <th>Items</th>

                  <th>Total</th>

                </tr>

              </thead>

              <tbody>

                {sales.map((sale) => (

                  <tr key={sale.saleId}>

                    <td>
                      INV-{sale.saleId}
                    </td>

                    <td>
                      {sale.customerName}
                    </td>

                    <td>

                      {
                        new Date(
                          sale.saleDate
                        ).toLocaleDateString()
                      }

                    </td>

                    <td>
                      {
                        sale.saleItems
                          ?.length
                      }
                    </td>

                    <td>
                      ₹{sale.totalAmount}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

        {/* PRODUCT REPORT */}
        {activeTab === "products" && (

          <div className="table-card">

            <div style={styles.sectionHeader}>

              <h2>
                Product Report
              </h2>

            </div>

            <table>

              <thead>

                <tr>

                  <th>Name</th>

                  <th>Category</th>

                  <th>Stock</th>

                  <th>Price</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {products.map((p) => (

                  <tr key={p.id}>

                    <td>{p.name}</td>

                    <td>{p.category}</td>

                    <td>{p.stock}</td>

                    <td>₹{p.price}</td>

                    <td>

                      <span
                        className={
                          p.status === "active"

                            ? "badge badge-green"

                            : "badge badge-red"
                        }
                      >

                        {p.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

        {/* LOW STOCK REPORT */}
        {activeTab === "stock" && (

          <div className="table-card">

            <div style={styles.sectionHeader}>

              <h2>
                Low Stock Report
              </h2>

            </div>

            <table>

              <thead>

                <tr>

                  <th>Product</th>

                  <th>Category</th>

                  <th>Stock</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {
                  products
                    .filter(
                      p => p.stock <= 5
                    )
                    .map((p) => (

                    <tr key={p.id}>

                      <td>{p.name}</td>

                      <td>{p.category}</td>

                      <td>{p.stock}</td>

                      <td>

                        <span
                          className="badge badge-red"
                        >
                          Low Stock
                        </span>

                      </td>

                    </tr>
                  ))
                }

              </tbody>

            </table>

          </div>
        )}

        {/* ANIMAL REPORT */}
        {activeTab === "animals" && (

          <div className="table-card">

            <div style={styles.sectionHeader}>

              <h2>
                Animal Report
              </h2>

            </div>

            <table>

              <thead>

                <tr>

                  <th>Name</th>

                  <th>Type</th>

                  <th>Breed</th>

                  <th>Health</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {animals.map((a) => (

                  <tr key={a.animalId}>

                    <td>{a.name}</td>

                    <td>{a.type}</td>

                    <td>{a.breed}</td>

                    <td>

                      <span
                        className={
                          a.healthStatus ===
                          "Healthy"

                            ? "badge badge-green"

                            : "badge badge-red"
                        }
                      >

                        {a.healthStatus}

                      </span>

                    </td>

                    <td>

                      <span
                        className={
                          a.status === "Active"

                            ? "badge badge-green"

                            : "badge badge-red"
                        }
                      >

                        {a.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

        {/* CATEGORY REPORT */}
        {activeTab === "category" && (

          <div className="table-card">

            <div style={styles.sectionHeader}>

              <h2>
                Category Report
              </h2>

            </div>

            <table>

              <thead>

                <tr>

                  <th>Category</th>

                  <th>Description</th>

                  <th>Location</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {categories.map((c) => (

                  <tr
                    key={c.categoryId}
                  >

                    <td>
                      {c.categoryName}
                    </td>

                    <td>
                      {
                        c.categoryDescription
                      }
                    </td>

                    <td>
                      {c.location}
                    </td>

                    <td>

                      <span
                        className={
                          c.status === "active"

                            ? "badge badge-green"

                            : "badge badge-red"
                        }
                      >

                        {c.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </Layout>
  );
}

const styles = {

  tabs: {

    display: "flex",

    gap: "12px",

    marginBottom: "25px",

    overflowX: "auto",

    paddingBottom: "5px"
  },

  tab: {

    padding: "10px 18px",

    border: "none",

    borderRadius: "10px",

    background: "#e2e8f0",

    cursor: "pointer",

    fontWeight: "600",

    whiteSpace: "nowrap",

    minWidth: "140px"
  },

  activeTab: {

    padding: "10px 18px",

    border: "none",

    borderRadius: "10px",

    background: "#15803d",

    color: "#fff",

    cursor: "pointer",

    fontWeight: "600",

    whiteSpace: "nowrap",

    minWidth: "140px"
  },

  sectionHeader: {

    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: "20px"
  }
};
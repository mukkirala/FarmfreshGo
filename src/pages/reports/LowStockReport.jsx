import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

import {
  getProducts
} from "../../services/api";

export default function LowStockReport({ setUser }) {

  // PRODUCTS
  const [products, setProducts]
    = useState([]);

  // SEARCH
  const [search, setSearch]
    = useState("");

  // LOAD PRODUCTS
  const fetchProducts = async () => {

    const data =
      await getProducts();

    // ONLY LOW STOCK
    const lowStock =
      data.filter(
        p =>
          p.stock <= 5 &&
          p.status !== "inactive"
      );

    setProducts(lowStock);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // FILTER
  const filteredProducts =
    products.filter(p =>

      p.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )

      ||

      p.category
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // COUNTS
  const totalLowStock =
    filteredProducts.length;

  const criticalStock =
    filteredProducts.filter(
      p => p.stock <= 2
    ).length;

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        {/* HEADER */}
        <div
          style={{
            display: "flex",

            justifyContent:
              "space-between",

            alignItems: "center",

            marginBottom: "25px"
          }}
        >

          <div>

            <div className="page-title">
              Low Stock Report
            </div>

            <div
              style={{
                color: "#64748b"
              }}
            >
              Monitor inventory alerts
            </div>

          </div>

          {/* EXPORT */}
          <button
            className="btn btn-primary"
          >
            Export PDF
          </button>

        </div>

        {/* SUMMARY CARDS */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              "repeat(2,1fr)",

            gap: "20px",

            marginBottom: "30px"
          }}
        >

          {/* LOW STOCK */}
          <div style={styles.card}>

            <div style={styles.iconYellow}>
              ⚠
            </div>

            <div style={styles.cardTitle}>
              Low Stock Products
            </div>

            <div style={styles.cardNumber}>
              {totalLowStock}
            </div>

          </div>

          {/* CRITICAL */}
          <div style={styles.card}>

            <div style={styles.iconRed}>
              🚨
            </div>

            <div style={styles.cardTitle}>
              Critical Stock
            </div>

            <div style={styles.cardNumber}>
              {criticalStock}
            </div>

          </div>

        </div>

        {/* SEARCH CARD */}
        <div style={styles.searchCard}>

          <input
            className="input"

            placeholder="Search products..."

            value={search}

            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }

            style={{
              width: "300px"
            }}
          />

        </div>

        {/* TABLE */}
        <div className="table-card">

          <div
            style={{
              display: "flex",

              justifyContent:
                "space-between",

              alignItems: "center",

              marginBottom: "20px"
            }}
          >

            <h3>
              Low Stock Products
            </h3>

          </div>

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

              {filteredProducts.map(
                (product) => (

                <tr key={product.id}>

                  {/* NAME */}
                  <td>
                    {product.name}
                  </td>

                  {/* CATEGORY */}
                  <td>
                    {product.category}
                  </td>

                  {/* STOCK */}
                  <td>

                    <span
                      style={{
                        fontWeight: "700",

                        color:
                          product.stock <= 2
                            ? "#dc2626"
                            : "#ca8a04"
                      }}
                    >
                      {product.stock}
                    </span>

                  </td>

                  {/* UNIT */}
                  <td>
                    {product.unit}
                  </td>

                  {/* STATUS */}
                  <td>

                    <span
                      className={`badge ${
                        product.stock <= 2
                          ? "badge-red"
                          : "badge-yellow"
                      }`}
                    >

                      {
                        product.stock <= 2
                          ? "Critical"
                          : "Low"
                      }

                    </span>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

          {/* NO DATA */}
          {filteredProducts.length === 0 && (

            <div
              style={{
                textAlign: "center",

                padding: "40px",

                color: "#64748b"
              }}
            >
              No low stock products
            </div>
          )}

        </div>

      </div>

    </Layout>
  );
}

const styles = {

  searchCard: {

    background: "#fff",

    borderRadius: "20px",

    padding: "20px",

    marginBottom: "30px",

    boxShadow:
      "0 2px 10px rgba(0,0,0,0.05)"
  },

  card: {

    background: "#fff",

    borderRadius: "20px",

    padding: "24px",

    boxShadow:
      "0 2px 10px rgba(0,0,0,0.05)"
  },

  cardTitle: {

    marginTop: "15px",

    color: "#64748b",

    fontWeight: "600"
  },

  cardNumber: {

    fontSize: "36px",

    fontWeight: "700",

    marginTop: "10px"
  },

  iconYellow: {

    width: "60px",

    height: "60px",

    borderRadius: "18px",

    background: "#fef9c3",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    fontSize: "28px"
  },

  iconRed: {

    width: "60px",

    height: "60px",

    borderRadius: "18px",

    background: "#fee2e2",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    fontSize: "28px"
  }
};
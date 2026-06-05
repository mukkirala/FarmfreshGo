import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

import {
  getDashboardStats,
  getSales
} from "../services/api";

export default function Dashboard({ setUser }) {

  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalSales: 0,
    lowStock: 0
  });

  // ✅ RECENT SALES
  const [recentSales, setRecentSales] = useState([]);

  // ✅ LOAD DASHBOARD DATA
  const fetchStats = async () => {

    // DASHBOARD CARDS
    const statsData = await getDashboardStats();

    setStats(statsData);

    // RECENT SALES
    const salesData = await getSales();

    setRecentSales(salesData.slice(0, 5));
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        {/* PAGE TITLE */}
        <div className="page-title">
          Dashboard
        </div>

        {/* DASHBOARD CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginTop: "20px"
          }}
        >

          {/* PRODUCTS */}
          <div className="table-card">

            <div
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px"
              }}
            >
              🌱 Products
            </div>

            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#16a34a"
              }}
            >
              {stats.totalProducts}
            </div>

          </div>

          {/* CATEGORIES */}
          <div className="table-card">

            <div
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px"
              }}
            >
              📂 Categories
            </div>

            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#2563eb"
              }}
            >
              {stats.totalCategories}
            </div>

          </div>

          {/* SALES */}
          <div className="table-card">

            <div
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px"
              }}
            >
              💰 Total Sales
            </div>

            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#ca8a04"
              }}
            >
              ₹{stats.totalSales}
            </div>

          </div>

          {/* LOW STOCK */}
          <div className="table-card">

            <div
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px"
              }}
            >
              ⚠ Low Stock
            </div>

            <div
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#dc2626"
              }}
            >
              {stats.lowStock}
            </div>

          </div>

        </div>

        {/* RECENT SALES */}
        <div
          className="table-card"
          style={{ marginTop: "30px" }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px"
            }}
          >

            <h3>Recent Sales</h3>

            <span
              style={{
                color: "#16a34a",
                fontWeight: "600",
                cursor: "pointer"
              }}
              onClick={() => navigate("/sales-history")}
            >
              View All
            </span>

          </div>

          <table>

            <thead>

              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {recentSales.map(sale => (

                <tr key={sale.saleId}>

                  <td>
                    #INV{sale.saleId}
                  </td>

                  <td>
                    {sale.customerName}
                  </td>

                  <td>
                    {new Date(sale.saleDate)
                      .toLocaleDateString()}
                  </td>

                  <td>
                    {sale.saleItems?.length} items
                  </td>

                  <td>
                    ₹{sale.totalAmount}
                  </td>

                  <td>

                    <span className="badge badge-green">
                      paid
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* QUICK ACTIONS */}
       

      </div>

    </Layout>
  );
}
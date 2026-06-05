import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

import {
  getSales
} from "../../services/api";

export default function SalesReport({ setUser }) {

  // DATA
  const [sales, setSales] = useState([]);

  // FILTERED DATA
  const [filteredSales, setFilteredSales]
    = useState([]);

  // DATES
  const [fromDate, setFromDate]
    = useState("");

  const [toDate, setToDate]
    = useState("");

  // LOAD SALES
  const fetchSales = async () => {

    const data = await getSales();

    setSales(data);

    setFilteredSales(data);
  };

  useEffect(() => {
    fetchSales();
  }, []);

  // GENERATE REPORT
  const handleGenerate = () => {

    if (!fromDate || !toDate) {

      alert("Select dates");

      return;
    }

    const filtered = sales.filter((sale) => {

      const saleDate =
        new Date(sale.saleDate);

      const from =
        new Date(fromDate);

      const to =
        new Date(toDate);

      return saleDate >= from &&
             saleDate <= to;
    });

    setFilteredSales(filtered);
  };

  // TOTAL SALES
  const totalAmount =
    filteredSales.reduce(
      (sum, sale) =>
        sum + sale.totalAmount,
      0
    );

  // TOTAL ORDERS
  const totalOrders =
    filteredSales.length;

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        {/* PAGE HEADER */}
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
              Sales Report
            </div>

            <div
              style={{
                color: "#64748b"
              }}
            >
              View sales analytics
            </div>

          </div>

          {/* EXPORT */}
          <button
            className="btn btn-primary"
          >
            Export PDF
          </button>

        </div>

        {/* FILTER CARD */}
        <div style={styles.filterCard}>

          <div
            style={{
              display: "grid",

              gridTemplateColumns:
                "1fr 1fr auto",

              gap: "15px",

              alignItems: "end"
            }}
          >

            {/* FROM */}
            <div>

              <label>
                From Date
              </label>

              <input
                type="date"

                className="input"

                value={fromDate}

                onChange={(e) =>
                  setFromDate(
                    e.target.value
                  )
                }
              />

            </div>

            {/* TO */}
            <div>

              <label>
                To Date
              </label>

              <input
                type="date"

                className="input"

                value={toDate}

                onChange={(e) =>
                  setToDate(
                    e.target.value
                  )
                }
              />

            </div>

            {/* BUTTON */}
            <button
              className="btn btn-primary"

              onClick={handleGenerate}
            >
              Generate
            </button>

          </div>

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

          {/* TOTAL SALES */}
          <div style={styles.card}>

            <div style={styles.iconGreen}>
              💰
            </div>

            <div style={styles.cardTitle}>
              Total Sales
            </div>

            <div style={styles.cardNumber}>
              ₹{totalAmount}
            </div>

          </div>

          {/* ORDERS */}
          <div style={styles.card}>

            <div style={styles.iconBlue}>
              📦
            </div>

            <div style={styles.cardTitle}>
              Total Orders
            </div>

            <div style={styles.cardNumber}>
              {totalOrders}
            </div>

          </div>

        </div>

        {/* REPORT TABLE */}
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
              Sales Report Table
            </h3>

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

              {filteredSales.map(
                (sale) => (

                <tr key={sale.saleId}>

                  {/* INVOICE */}
                  <td>
                    INV-
                    {sale.saleId}
                  </td>

                  {/* CUSTOMER */}
                  <td>
                    {sale.customerName}
                  </td>

                  {/* DATE */}
                  <td>

                    {
                      new Date(
                        sale.saleDate
                      ).toLocaleDateString()
                    }

                  </td>

                  {/* ITEMS */}
                  <td>

                    {
                      sale.saleItems
                        ?.length
                    }

                  </td>

                  {/* TOTAL */}
                  <td>
                    ₹
                    {sale.totalAmount}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

          {/* NO DATA */}
          {filteredSales.length === 0 && (

            <div
              style={{
                textAlign: "center",

                padding: "40px",

                color: "#64748b"
              }}
            >
              No sales found
            </div>
          )}

        </div>

      </div>

    </Layout>
  );
}

const styles = {

  filterCard: {

    background: "#fff",

    borderRadius: "20px",

    padding: "25px",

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

  iconGreen: {

    width: "60px",

    height: "60px",

    borderRadius: "18px",

    background: "#dcfce7",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    fontSize: "28px"
  },

  iconBlue: {

    width: "60px",

    height: "60px",

    borderRadius: "18px",

    background: "#dbeafe",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    fontSize: "28px"
  }
};
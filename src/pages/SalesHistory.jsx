import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getSales } from "../services/api";

export default function SalesHistory({ setUser }) {

  const [sales, setSales] = useState([]);

  // LOAD SALES
  const fetchSales = async () => {

    const data = await getSales();

    setSales(data);
  };

  useEffect(() => {
    fetchSales();
  }, []);

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        <div className="page-title">
          Sales History
        </div>

        <div className="table-card">

          <table>

            <thead>

              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Date</th>
              </tr>

            </thead>

            <tbody>

              {sales.map(sale => (

                sale.saleItems.map(item => (

                  <tr key={item.saleItemId}>

                    <td>{sale.customerName}</td>

                    <td>
                      {item.product?.name}
                    </td>

                    <td>{item.quantity}</td>

                    <td>₹{item.total}</td>

                    <td>
                      {new Date(sale.saleDate)
                        .toLocaleDateString()}
                    </td>

                  </tr>

                ))

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}
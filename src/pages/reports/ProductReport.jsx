import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { getSales } from "../../services/api";

export default function ProductReport({ setUser }) {

  const [products, setProducts] = useState([]);

  const fetchReport = async () => {

    const sales = await getSales();

    const map = {};

    sales.forEach(sale => {

      sale.saleItems?.forEach(item => {

        const name = item.product?.name;

        if (!map[name]) {

          map[name] = {
            product: name,
            qty: 0,
            revenue: 0
          };
        }

        map[name].qty += item.quantity;

        map[name].revenue += item.total;
      });
    });

    setProducts(Object.values(map));
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        <div className="page-title">
          Product Wise Sales Report
        </div>

        <div className="table-card">

          <table>

            <thead>

              <tr>

                <th>Product</th>

                <th>Sold Qty</th>

                <th>Revenue</th>

              </tr>

            </thead>

            <tbody>

              {products.map((p, index) => (

                <tr key={index}>

                  <td>{p.product}</td>

                  <td>{p.qty}</td>

                  <td>₹{p.revenue}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}
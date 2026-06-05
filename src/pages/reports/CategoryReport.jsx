import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

import {
  getCategories,
  getProducts
} from "../../services/api";

export default function CategoryReport({ setUser }) {

  const [report, setReport]
    = useState([]);

  const fetchReport = async () => {

    const categories =
      await getCategories();

    const products =
      await getProducts();

    const result =
      categories.map(c => {

        const count =
          products.filter(
            p =>
              p.category ===
              c.categoryName
          ).length;

        return {

          category:
            c.categoryName,

          totalProducts:
            count
        };
      });

    setReport(result);
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        <div className="page-title">
          Category Report
        </div>

        <div className="table-card">

          <table>

            <thead>

              <tr>

                <th>Category</th>

                <th>Total Products</th>

              </tr>

            </thead>

            <tbody>

              {report.map((r, index) => (

                <tr key={index}>

                  <td>{r.category}</td>

                  <td>{r.totalProducts}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}
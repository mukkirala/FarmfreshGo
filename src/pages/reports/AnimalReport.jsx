import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { getAnimals } from "../../services/api";

export default function AnimalReport({ setUser }) {

  const [animals, setAnimals] = useState([]);

  const fetchAnimals = async () => {

    const data = await getAnimals();

    setAnimals(
      data.filter(
        a => a.status !== "Inactive"
      )
    );
  };

  useEffect(() => {
    fetchAnimals();
  }, []);

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        <div className="page-title">
          Animal Health Report
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3,1fr)",
            gap: "20px",
            marginBottom: "30px"
          }}
        >

          <div className="table-card">

            <h3>Healthy</h3>

            <h1 style={{ color: "green" }}>

              {
                animals.filter(
                  a =>
                    a.healthStatus ===
                    "Healthy"
                ).length
              }

            </h1>

          </div>

          <div className="table-card">

            <h3>Under Treatment</h3>

            <h1 style={{ color: "orange" }}>

              {
                animals.filter(
                  a =>
                    a.healthStatus ===
                    "Under Treatment"
                ).length
              }

            </h1>

          </div>

          <div className="table-card">

            <h3>Critical</h3>

            <h1 style={{ color: "red" }}>

              {
                animals.filter(
                  a =>
                    a.healthStatus ===
                    "Critical"
                ).length
              }

            </h1>

          </div>

        </div>

        <div className="table-card">

          <table>

            <thead>

              <tr>

                <th>Name</th>

                <th>Type</th>

                <th>Breed</th>

                <th>Health</th>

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
                      className={`badge ${
                        a.healthStatus ===
                        "Healthy"
                          ? "badge-green"
                          : "badge-red"
                      }`}
                    >

                      {a.healthStatus}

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
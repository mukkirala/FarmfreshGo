import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import {
  getAnimals,
  addAnimal,
  updateAnimal,
  deleteAnimal
} from "../services/api";

export default function Animals({ setUser }) {

  // DATA
  const [animals, setAnimals] = useState([]);

  // SEARCH
  const [search, setSearch] = useState("");

  // MODAL
  const [showModal, setShowModal] = useState(false);

  // EDIT
  const [editId, setEditId] = useState(null);

  // FORM
  const [animalForm, setAnimalForm] = useState({

    name: "",

    type: "Cow",

    breed: "",

    age: 0,

    tagId: "",

    healthStatus: "Healthy"
  });

  // LOAD
  const fetchAnimals = async () => {

    const data = await getAnimals();

    const active =
      data.filter(
        a => a.status !== "Inactive"
      );

    setAnimals(active);
  };

  useEffect(() => {
    fetchAnimals();
  }, []);

  // SAVE / UPDATE
  const handleSave = async () => {

    // VALIDATION
    if (
      !animalForm.name ||
      !animalForm.breed ||
      !animalForm.tagId
    ) {
      alert("Fill all fields");
      return;
    }

    const payload = {

      name: animalForm.name,

      type: animalForm.type,

      breed: animalForm.breed,

      age: Number(animalForm.age),

      tagId: animalForm.tagId,

      healthStatus:
        animalForm.healthStatus
    };

    // UPDATE
    if (editId) {

      await updateAnimal(
        editId,
        payload
      );

      alert("Animal updated");
    }

    // ADD
    else {

      await addAnimal(payload);

      alert("Animal added");
    }

    // RESET
    setAnimalForm({

      name: "",

      type: "Cow",

      breed: "",

      age: 0,

      tagId: "",

      healthStatus: "Healthy"
    });

    setEditId(null);

    setShowModal(false);

    fetchAnimals();
  };

  // EDIT
  const handleEdit = (animal) => {

    setEditId(animal.animalId);

    setAnimalForm({

      name: animal.name,

      type: animal.type,

      breed: animal.breed,

      age: animal.age,

      tagId: animal.tagId,

      healthStatus:
        animal.healthStatus
    });

    setShowModal(true);
  };

  // DELETE
  const handleDelete = async (id) => {

    if (
      !window.confirm(
        "Delete animal?"
      )
    ) return;

    await deleteAnimal(id);

    fetchAnimals();
  };

  // FILTER
  const filteredAnimals =
    animals.filter(a =>

      a.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )

      ||

      a.breed
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <Layout setUser={setUser}>

      <div className="page-content">

        {/* TITLE */}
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
              Animal Management
            </div>

            <div
              style={{
                color: "#64748b"
              }}
            >
              Manage livestock and health
            </div>

          </div>

          <button
            className="btn btn-primary"

            onClick={() => {

              setEditId(null);

              setAnimalForm({

                name: "",

                type: "Cow",

                breed: "",

                age: 0,

                tagId: "",

                healthStatus:
                  "Healthy"
              });

              setShowModal(true);
            }}
          >
            + Add Animal
          </button>

        </div>

        {/* CARDS */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              "repeat(4,1fr)",

            gap: "20px",

            marginBottom: "30px"
          }}
        >

          {/* TOTAL */}
          <div style={styles.card}>

            <div style={styles.cardTitle}>
              Total Animals
            </div>

            <div style={styles.cardNumber}>
              {animals.length}
            </div>

          </div>

          {/* HEALTHY */}
          <div style={styles.card}>

            <div style={styles.cardTitle}>
              Healthy
            </div>

            <div
              style={{
                ...styles.cardNumber,
                color: "#16a34a"
              }}
            >
              {
                animals.filter(
                  x =>
                    x.healthStatus ===
                    "Healthy"
                ).length
              }
            </div>

          </div>

          {/* TREATMENT */}
          <div style={styles.card}>

            <div style={styles.cardTitle}>
              Under Treatment
            </div>

            <div
              style={{
                ...styles.cardNumber,
                color: "#dc2626"
              }}
            >
              {
                animals.filter(
                  x =>
                    x.healthStatus !==
                    "Healthy"
                ).length
              }
            </div>

          </div>

          {/* TYPES */}
          <div style={styles.card}>

            <div style={styles.cardTitle}>
              Animal Types
            </div>

            <div
              style={{
                ...styles.cardNumber,
                color: "#2563eb"
              }}
            >
              {
                new Set(
                  animals.map(
                    x => x.type
                  )
                ).size
              }
            </div>

          </div>

        </div>

        {/* TABLE CARD */}
        <div className="table-card">

          {/* HEADER */}
          <div
            style={{
              display: "flex",

              justifyContent:
                "space-between",

              alignItems: "center",

              marginBottom: "20px"
            }}
          >

            <input
              className="input"

              placeholder="Search animals..."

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
          <table>

            <thead>

              <tr>

                <th>Name</th>

                <th>Type</th>

                <th>Breed</th>

                <th>Age</th>

                <th>Tag ID</th>

                <th>Health</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredAnimals.map(
                (animal) => (

                <tr
                  key={animal.animalId}
                >

                  <td>
                    {animal.name}
                  </td>

                  <td>
                    {animal.type}
                  </td>

                  <td>
                    {animal.breed}
                  </td>

                  <td>
                    {animal.age}
                  </td>

                  <td>
                    {animal.tagId}
                  </td>

                  <td>

                    <span
                      className={`badge ${
                        animal.healthStatus ===
                        "Healthy"
                          ? "badge-green"
                          : "badge-red"
                      }`}
                    >

                      {
                        animal.healthStatus
                      }

                    </span>

                  </td>

                  {/* ACTIONS */}
                  <td>

                    <div
                      style={{
                        display: "flex",
                        gap: "10px"
                      }}
                    >

                      {/* EDIT */}
                      <button
                        className="btn btn-primary"

                        onClick={() =>
                          handleEdit(
                            animal
                          )
                        }
                      >
                        Edit
                      </button>

                      {/* DELETE */}
                      <button
                        className="btn btn-danger"

                        onClick={() =>
                          handleDelete(
                            animal.animalId
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* MODAL */}
      {showModal && (

        <div style={styles.overlay}>

          <div style={styles.modal}>

            {/* HEADER */}
            <div
              style={{
                display: "flex",

                justifyContent:
                  "space-between",

                marginBottom: "20px"
              }}
            >

              <div>

                <h2
                  style={{
                    margin: 0
                  }}
                >
                  {
                    editId
                      ? "Edit Animal"
                      : "Add Animal"
                  }
                </h2>

                <p
                  style={{
                    color: "#64748b"
                  }}
                >
                  Add livestock details
                </p>

              </div>

              <button
                style={styles.closeBtn}

                onClick={() =>
                  setShowModal(false)
                }
              >
                ✕
              </button>

            </div>

            {/* FORM GRID */}
            <div
              style={{
                display: "grid",

                gridTemplateColumns:
                  "1fr 1fr",

                gap: "15px"
              }}
            >

              {/* NAME */}
              <div>

                <label>Name</label>

                <input
                  className="input"

                  placeholder="e.g. Ganga"

                  value={
                    animalForm.name
                  }

                  onChange={(e) =>
                    setAnimalForm({
                      ...animalForm,

                      name:
                        e.target.value
                    })
                  }
                />

              </div>

              {/* TYPE */}
              <div>

                <label>Type</label>

                <select
                  className="input"

                  value={
                    animalForm.type
                  }

                  onChange={(e) =>
                    setAnimalForm({
                      ...animalForm,

                      type:
                        e.target.value
                    })
                  }
                >

                  <option>
                    Cow
                  </option>

                  <option>
                    Buffalo
                  </option>

                  <option>
                    Goat
                  </option>

                  <option>
                    Sheep
                  </option>

                </select>

              </div>

              {/* BREED */}
              <div>

                <label>Breed</label>

                <input
                  className="input"

                  placeholder="e.g. Gir"

                  value={
                    animalForm.breed
                  }

                  onChange={(e) =>
                    setAnimalForm({
                      ...animalForm,

                      breed:
                        e.target.value
                    })
                  }
                />

              </div>

              {/* AGE */}
              <div>

                <label>
                  Age (years)
                </label>

                <input
                  type="number"

                  className="input"

                  value={
                    animalForm.age
                  }

                  onChange={(e) =>
                    setAnimalForm({
                      ...animalForm,

                      age:
                        e.target.value
                    })
                  }
                />

              </div>

              {/* TAG */}
              <div>

                <label>Tag/ID</label>

                <input
                  className="input"

                  placeholder="e.g. A001"

                  value={
                    animalForm.tagId
                  }

                  onChange={(e) =>
                    setAnimalForm({
                      ...animalForm,

                      tagId:
                        e.target.value
                    })
                  }
                />

              </div>

              {/* HEALTH */}
              <div>

                <label>
                  Health Status
                </label>

                <select
                  className="input"

                  value={
                    animalForm.healthStatus
                  }

                  onChange={(e) =>
                    setAnimalForm({
                      ...animalForm,

                      healthStatus:
                        e.target.value
                    })
                  }
                >

                  <option>
                    Healthy
                  </option>

                  <option>
                    Under Treatment
                  </option>

                  <option>
                    Critical
                  </option>

                </select>

              </div>

            </div>

            {/* FOOTER */}
            <div
              style={{
                display: "flex",

                justifyContent:
                  "flex-end",

                gap: "12px",

                marginTop: "30px"
              }}
            >

              <button
                className="btn btn-danger"

                onClick={() =>
                  setShowModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="btn btn-primary"

                onClick={handleSave}
              >
                {
                  editId
                    ? "Update Animal"
                    : "Save Animal"
                }
              </button>

            </div>

          </div>

        </div>
      )}

    </Layout>
  );
}

const styles = {

  card: {

    background: "#fff",

    borderRadius: "20px",

    padding: "24px",

    boxShadow:
      "0 2px 10px rgba(0,0,0,0.05)"
  },

  cardTitle: {

    color: "#64748b",

    fontWeight: "600",

    marginBottom: "15px"
  },

  cardNumber: {

    fontSize: "40px",

    fontWeight: "700",

    color: "#0f172a"
  },

  overlay: {

    position: "fixed",

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    background:
      "rgba(0,0,0,0.5)",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    zIndex: 1000
  },

  modal: {

    background: "#fff",

    width: "700px",

    borderRadius: "24px",

    padding: "30px"
  },

  closeBtn: {

    border: "none",

    background: "#f1f5f9",

    width: "36px",

    height: "36px",

    borderRadius: "10px",

    cursor: "pointer",

    fontSize: "18px"
  }
};
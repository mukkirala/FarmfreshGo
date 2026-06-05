import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage({ setUser }) {
  const navigate = useNavigate();
  const [role, setRole] = useState("admin");

  const handleLogin = () => {
    const userData = {
      name: role,
      role: role
    };

    setUser(userData);

    if (role === "customer") {
      navigate("/shop");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>FarmGoFresh</h2>

        <div style={styles.roles}>
          {["admin", "staff", "customer"].map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                ...styles.roleBtn,
                background: role === r ? "green" : "#eee",
                color: role === r ? "#fff" : "#000"
              }}
            >
              {r}
            </button>
          ))}
        </div>

        <button style={styles.loginBtn} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5"
  },
  card: {
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    textAlign: "center"
  },
  roles: {
    display: "flex",
    gap: "10px",
    margin: "20px 0"
  },
  roleBtn: {
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  loginBtn: {
    padding: "10px",
    background: "green",
    color: "#fff",
    border: "none"
  }
};
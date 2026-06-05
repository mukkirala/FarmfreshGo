import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Layout({ children, setUser }) {

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ SIDEBAR COLLAPSE
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "🏠"
    },
    {
      name: "Products",
      path: "/products",
      icon: "📦"
    },
    {
      name: "Inventory",
      path: "/inventory",
      icon: "📊"
    },
    {
      name: "Sales",
      path: "/sales",
      icon: "💰"
    },
    {
      name: "Sales History",
      path: "/sales-history",
      icon: "🧾"
    },
    {
      name: "Category",
      path: "/category",
      icon: "📂"
    },
    {
      name: "Animals",
      path: "/animals",
      icon: "🐄"
    },
    {
      name: "Reports",
      path: "/reports",
      icon: "📈"
    }
 
  ];

  return (

    <div style={styles.container}>

      {/* SIDEBAR */}
      <div
        style={{
          ...styles.sidebar,
          width: collapsed ? "90px" : "260px"
        }}
      >

        {/* HAMBURGER */}
        <div
          style={{
            display: "flex",
            justifyContent: collapsed
              ? "center"
              : "flex-end",

            marginBottom: "20px"
          }}
        >

          <button
            onClick={() => setCollapsed(!collapsed)}
            style={styles.menuBtn}
          >
            ☰
          </button>

        </div>

        {/* LOGO */}
        <div style={styles.logoSection}>

          <div style={styles.logoBox}>
            🌾
          </div>

          {!collapsed && (
            <div>

              <h2 style={styles.logoText}>
                FarmGoFresh
              </h2>

              <p style={styles.logoSub}>
                Fresh from Farm to You
              </p>

            </div>
          )}

        </div>

        {/* MENU TITLE */}
        {!collapsed && (
          <div style={styles.menuTitle}>
            MAIN MENU
          </div>
        )}

        {/* MENU */}
        <div style={{ marginTop: "10px" }}>

          {menuItems.map((item) => (

            <Link
              key={item.path}
              to={item.path}

              style={{
                ...styles.link,

                justifyContent:
                  collapsed
                    ? "center"
                    : "flex-start",

                background:
                  location.pathname === item.path
                    ? "rgba(255,255,255,0.15)"
                    : "transparent",

                border:
                  location.pathname === item.path
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "none"
              }}
            >

              <span style={{ fontSize: "22px" }}>
                {item.icon}
              </span>

              {!collapsed && item.name}

            </Link>
          ))}

        </div>

        {/* USER BOX */}
        {!collapsed && (

          <div style={styles.userBox}>

            <div style={styles.avatar}>
              P
            </div>

            <div>

              <div style={styles.userName}>
                Priya Staff
              </div>

              <div style={styles.userRole}>
                staff
              </div>

            </div>

          </div>
        )}

 <div
  style={{
    marginTop: "10px",
    display: "flex",
    justifyContent: "center"
  }}
>

  <button
    style={{
      ...styles.logoutBtn,
      width: collapsed ? "55px" : "90%"
    }}

    onClick={handleLogout}
  >

    <span style={{ fontSize: "20px" }}>
      ↪
    </span>

    {!collapsed && "Logout"}

  </button>

</div>

</div>
      {/* CONTENT */}
      <div style={styles.content}>
        {children}
      </div>

    </div>
  );
}

const styles = {

  container: {
    display: "flex",
    height: "100vh",
    overflow: "hidden"
  },

  sidebar: {
    background:
      "linear-gradient(180deg,#15803d 0%,#166534 100%)",

    color: "#fff",

    padding: "18px",

    display: "flex",
    flexDirection: "column",

    transition: "0.3s",

    overflowY: "auto",
    overflowX: "hidden",

    boxShadow: "4px 0 20px rgba(0,0,0,0.15)"
  },

  menuBtn: {
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: "28px",
    cursor: "pointer"
  },

  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "25px"
  },

  logoBox: {
    width: "52px",
    height: "52px",
    borderRadius: "14px",

    background:
      "linear-gradient(135deg,#4ade80,#22c55e)",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    fontSize: "28px",

    flexShrink: 0
  },

  logoText: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "700"
  },

  logoSub: {
    margin: 0,
    fontSize: "12px",
    color: "rgba(255,255,255,0.7)"
  },

  menuTitle: {
    fontSize: "12px",
    letterSpacing: "2px",
    color: "rgba(255,255,255,0.5)",
    fontWeight: "700"
  },

  link: {
    display: "flex",
    alignItems: "center",

    gap: "14px",

    color: "#fff",
    textDecoration: "none",

    padding: "10px 14px",

    borderRadius: "12px",

    marginBottom: "8px",

    fontWeight: "600",

    transition: "0.2s"
  },

  userBox: {
    marginTop: "auto",

    background: "rgba(255,255,255,0.08)",

    borderRadius: "14px",

    padding: "14px",

    display: "flex",
    alignItems: "center",

    gap: "12px",

    marginBottom: "15px"
  },

  avatar: {
    width: "44px",
    height: "44px",

    borderRadius: "12px",

    background:
      "linear-gradient(135deg,#4ade80,#22c55e)",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    fontWeight: "700",
    fontSize: "18px"
  },

  userName: {
    fontWeight: "700",
    fontSize: "15px"
  },

  userRole: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.6)"
  },
logoutBtn: {

  padding: "12px 18px",

  background: "rgba(255,255,255,0.08)",

  color: "#fff",

  border:
    "1px solid rgba(255,255,255,0.05)",

  borderRadius: "14px",

  cursor: "pointer",

  fontWeight: "700",

  fontSize: "16px",

  marginTop: "12px",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  gap: "10px",

  width: "100%",

  backdropFilter: "blur(10px)"
},

  content: {
    flex: 1,

    padding: "30px",

    background: "#f5f5f0",

    overflowY: "auto"
  }
};
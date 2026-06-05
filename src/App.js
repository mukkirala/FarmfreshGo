import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SalesHistory from "./pages/SalesHistory";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import Shop from "./pages/Shop";
import Products from "./pages/Products";
import Sales from "./pages/Sales";
import Inventory from "./pages/Inventory";
import Category from "./pages/Category";
import Animals from "./pages/Animals";
import Reports from "./pages/Reports";
import SalesReport from "./pages/reports/SalesReport";
import LowStockReport from "./pages/reports/LowStockReport";
import ProductReport from "./pages/reports/ProductReport";
import AnimalReport from "./pages/reports/AnimalReport";
import CategoryReport from "./pages/reports/CategoryReport";

function App() {

  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);

  // ✅ PROTECT ROUTES
  const PrivateRoute = ({ children }) => {
    return user ? children : <Navigate to="/" />;
  };

  return (
    <>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={<LoginPage setUser={setUser} />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard setUser={setUser} />
            </PrivateRoute>
          }
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <Products
                products={products}
                setProducts={setProducts}
                setUser={setUser}
              />
            </PrivateRoute>
          }
        />

        {/* SALES */}
        <Route
          path="/sales"
          element={
            <PrivateRoute>
              <Sales
                products={products}
                setProducts={setProducts}
                setUser={setUser}
              />
            </PrivateRoute>
          }
        />
<Route
  path="/sales-history"
  element={
    <PrivateRoute>
      <SalesHistory setUser={setUser} />
    </PrivateRoute>
  }
/>
        {/* INVENTORY */}
        <Route
          path="/inventory"
          element={
            <PrivateRoute>
              <Inventory
                products={products}
                setProducts={setProducts}
                setUser={setUser}
              />
            </PrivateRoute>
          }
        />

        {/* CATEGORY */}
        <Route
          path="/category"
          element={
            <PrivateRoute>
              <Category
                category={categories}
                setCategory={setCategories}
                setUser={setUser}
              />
            </PrivateRoute>
          }
        />

        {/* SHOP */}
        <Route
          path="/shop"
          element={<Shop />}
        />
     <Route
  path="/animals"
  element={
    <PrivateRoute>
      <Animals setUser={setUser} />
    </PrivateRoute>
  }
/>

<Route
  path="/reports"
  element={
    <PrivateRoute>
      <Reports setUser={setUser} />
    </PrivateRoute>
  }
/> 
{/* SALES REPORT */}
<Route
  path="/reports/sales"
  element={
    <PrivateRoute>
      <SalesReport setUser={setUser} />
    </PrivateRoute>
  }
/>

{/* LOW STOCK REPORT */}
<Route
  path="/reports/low-stock"
  element={
    <PrivateRoute>
      <LowStockReport setUser={setUser} />
    </PrivateRoute>
  }
/>

{/* PRODUCT REPORT */}
<Route
  path="/reports/products"
  element={
    <PrivateRoute>
      <ProductReport setUser={setUser} />
    </PrivateRoute>
  }
/>

{/* ANIMAL REPORT */}
<Route
  path="/reports/animals"
  element={
    <PrivateRoute>
      <AnimalReport setUser={setUser} />
    </PrivateRoute>
  }
/>

{/* CATEGORY REPORT */}
<Route
  path="/reports/categories"
  element={
    <PrivateRoute>
      <CategoryReport setUser={setUser} />
    </PrivateRoute>
  }
/>

      </Routes>

      {/* ✅ TOAST NOTIFICATIONS */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
      />


    </>
  );
}

export default App;
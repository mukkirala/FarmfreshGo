import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { toast } from "react-toastify";
import {
  getProducts,
  createSale
} from "../services/api";

export default function Sales({ setUser }) {

  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    customerName: "",
    productId: "",
    quantity: 1
  });

  const [selectedProduct, setSelectedProduct] = useState(null);

  // ✅ LOAD PRODUCTS
  const fetchProducts = async () => {
    const data = await getProducts();

    // only active products
    const active = data.filter(p => p.status !== "inactive");

    setProducts(active);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ HANDLE PRODUCT CHANGE
  const handleProduct = (id) => {
    setForm({ ...form, productId: id });

    const product = products.find(p => p.id === Number(id));

    setSelectedProduct(product);
  };

  // ✅ TOTAL
  const total =
    selectedProduct
      ? selectedProduct.price * form.quantity
      : 0;

  // ✅ SAVE SALE
 const handleSave = async () => {

  if (!form.customerName || !form.productId) {
    alert("Fill all fields");
    return;
  }

  const payload = {
    customerName: form.customerName,

    saleItems: [
      {
        productId: Number(form.productId),
        quantity: Number(form.quantity)
      }
    ]
  };

  const result = await createSale(payload);

  // ❌ ERROR
  if (!result.success) {

    toast.error(result.message);

    return;
  }

  // ✅ SUCCESS
toast.success("Sale completed successfully");
  // RESET
  setForm({
    customerName: "",
    productId: "",
    quantity: 1
  });

  setSelectedProduct(null);

  fetchProducts();
};

  return (
    <Layout setUser={setUser}>

      <div className="page-content">

        <div className="page-title">
          Sales
        </div>

        <div className="table-card">

          <div className="modal-body">

            {/* CUSTOMER */}
            <label>Customer Name</label>

            <input
              className="input"
              value={form.customerName}
              onChange={e =>
                setForm({
                  ...form,
                  customerName: e.target.value
                })
              }
            />

            {/* PRODUCT */}
            <label>Product</label>

            <select
              className="input"
              value={form.productId}
              onChange={e => handleProduct(e.target.value)}
            >
              <option value="">Select Product</option>

              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            {/* PRICE */}
            {selectedProduct && (
              <>
                <label>Price</label>

                <input
                  className="input"
                  value={selectedProduct.price}
                  disabled
                />
              </>
            )}

            {/* QTY */}
            <label>Quantity</label>

            <input
              type="number"
              className="input"
              value={form.quantity}
              onChange={e =>
                setForm({
                  ...form,
                  quantity: e.target.value
                })
              }
            />

            {/* TOTAL */}
            <label>Total</label>

            <input
              className="input"
              value={total}
              disabled
            />

            <br />
<div style={{ marginTop: "20px" }}></div>
            <button
              className="btn btn-primary"
              onClick={handleSave}
            >
              Complete Sale
            </button>
</div>
          </div>

        </div>


    </Layout>
  );
}
const BASE_URL = "https://localhost:7083/api"; // change port

// GET PRODUCTS
export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/product`);
  return res.json();
};

// ADD PRODUCT
export const addProduct = async (product) => {
  await fetch(`${BASE_URL}/product`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  });
};
// UPDATE PRODUCT
export const updateProduct = async (id, data) => {
  const res = await fetch(`${BASE_URL}/product/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    console.error("Update failed");
  }
};
// DELETE PRODUCT
export const deleteProduct = async (id) => {
  await fetch(`${BASE_URL}/product/${id}`, {
    method: "DELETE"
  });
};


export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/category`);
  return res.json();
};

export const addCategory = async (category) => {
  await fetch(`${BASE_URL}/category`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(category)
  });
};

export const updateCategory = async (id, data) => {
  const res = await fetch(`${BASE_URL}/category/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    console.error("Update failed");
  }
};

export const deleteCategory = async (id) => {
  await fetch(`${BASE_URL}/category/${id}`, {
    method: "DELETE"
  });
};


// GET SALES
export const getSales = async () => {
  const res = await fetch(`${BASE_URL}/sales`);
  return res.json();
};

// CREATE SALE
export const createSale = async (sale) => {

  const res = await fetch(`${BASE_URL}/sales`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(sale)
  });

  // ❌ ERROR
  if (!res.ok) {

    const message = await res.text();

    return {
      success: false,
      message
    };
  }

  // ✅ SUCCESS
  const data = await res.json();

  return {
    success: true,
    data
  };
};
// DASHBOARD STATS

export const getDashboardStats = async () => {

  // PRODUCTS
  const productsRes = await fetch(`${BASE_URL}/product`);
  const products = await productsRes.json();

  // CATEGORIES
  const categoriesRes = await fetch(`${BASE_URL}/category`);
  const categories = await categoriesRes.json();

  // SALES
  const salesRes = await fetch(`${BASE_URL}/sales`);
  const sales = await salesRes.json();

  // TOTAL SALES
  const totalSales = sales.reduce(
    (sum, s) => sum + s.totalAmount,
    0
  );

  // LOW STOCK
  const lowStock = products.filter(
    p => p.stock <= 5 && p.status !== "inactive"
  ).length;

const activeProducts = products.filter(
  p => p.status !== "inactive"
);

const activeCategories = categories.filter(
  c => c.status !== "inactive"
);

return {
  totalProducts: activeProducts.length,
  totalCategories: activeCategories.length,
    totalSales,
    lowStock
  };
};


// GET ANIMALS
export const getAnimals = async () => {

  const res = await fetch(`${BASE_URL}/animal`);

  return await res.json();
};

// ADD ANIMAL
export const addAnimal = async (animal) => {

  await fetch(`${BASE_URL}/animal`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(animal)
  });
};

// UPDATE ANIMAL
export const updateAnimal = async (id, data) => {

  await fetch(`${BASE_URL}/animal/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(data)
  });
};

// DELETE ANIMAL
export const deleteAnimal = async (id) => {

  await fetch(`${BASE_URL}/animal/${id}`, {
    method: "DELETE"
  });
};
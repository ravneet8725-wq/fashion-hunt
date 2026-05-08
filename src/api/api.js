const CATALOG_BASE_URL =
  import.meta.env.VITE_CATALOG_API_URL || "https://e-coomerce-mern.onrender.com/api";
const AUTH_BASE_URL = import.meta.env.VITE_AUTH_API_URL || "http://localhost:5000/api";

// ========== PRODUCTS ==========

// Get all products
export const getAllProducts = async () => {
  const res = await fetch(`${CATALOG_BASE_URL}/products`);
  return res.json();
};

// Get products by category
export const getProductsByCategory = async (category) => {
  const res = await fetch(`${CATALOG_BASE_URL}/products?category=${category}`);
  return res.json();
};

// Get single product by ID
export const getProductById = async (id) => {
  const res = await fetch(`${CATALOG_BASE_URL}/products/${id}`);
  return res.json();
};

// ========== HOME SECTIONS (BANNERS) ==========

// Get all homepage sections
export const getHomeSections = async () => {
  const res = await fetch(`${CATALOG_BASE_URL}/home-sections`);
  return res.json();
};

// OPTIONAL: Get single home section (if ever needed)
export const getHomeSectionById = async (id) => {
  const res = await fetch(`${CATALOG_BASE_URL}/home-sections/${id}`);
  return res.json();
};

// ========== AUTH ==========

export const signupUser = async (payload) => {
  const res = await fetch(`${AUTH_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Signup failed");
  return data;
};

export const loginUser = async (payload) => {
  const res = await fetch(`${AUTH_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");
  return data;
};

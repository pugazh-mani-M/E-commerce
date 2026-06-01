// Fake Store API service layer
const BASE_URL = 'https://fakestoreapi.com';

const handleResponse = async (res) => {
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
};

export const api = {
  getProducts: () => fetch(`${BASE_URL}/products`).then(handleResponse),
  getProduct: (id) => fetch(`${BASE_URL}/products/${id}`).then(handleResponse),
  getCategories: () => fetch(`${BASE_URL}/products/categories`).then(handleResponse),
  getProductsByCategory: (cat) => fetch(`${BASE_URL}/products/category/${cat}`).then(handleResponse),
};

const USD_TO_INR = 83;
export const formatPrice = (price) => `₹${(Number(price) * USD_TO_INR).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const truncate = (str, n = 50) => str?.length > n ? str.slice(0, n) + '…' : str;

export const sortProducts = (products, sortBy) => {
  const arr = [...products];
  if (sortBy === 'price-asc') return arr.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') return arr.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') return arr.sort((a, b) => b.rating.rate - a.rating.rate);
  return arr;
};

export const filterProducts = (products, { category, search }) => {
  return products.filter(p => {
    const matchCat = !category || category === 'all' || p.category === category;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });
};

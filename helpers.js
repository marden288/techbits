export const fmt = (n) =>
  `₱${Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

export const stars = (r) =>
  '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

export const getStockBadge = (stock) => {
  if (stock > 10) return { class: 'badge-green', label: 'In Stock' };
  if (stock > 0) return { class: 'badge-yellow', label: `${stock} left` };
  return { class: 'badge-red', label: 'Out of Stock' };
};

export const getStatusStyle = (status) => {
  const map = {
    Pending:    { color: 'var(--warning)',      bg: 'rgba(255,179,71,0.1)',  step: 1 },
    Processing: { color: 'var(--blue-primary)', bg: 'rgba(0,144,255,0.1)',  step: 2 },
    Shipped:    { color: 'var(--accent-cyan)',  bg: 'rgba(0,229,255,0.1)',  step: 3 },
    Delivered:  { color: 'var(--success)',      bg: 'rgba(0,214,143,0.1)', step: 4 },
  };
  return map[status] || map.Pending;
};
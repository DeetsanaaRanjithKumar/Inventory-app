export default function StockAlert({ product }) {
  if (product.qty < 5) {
    return <p style={{ color: "red" }}>Low Stock!</p>;
  }
  return null;
}
import { useState, useEffect } from "react";
import AddProduct from "./AddProduct";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";
import { getProducts } from "../services/productService";
import "../styles/Product.css";

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [products, setProducts] = useState([]);
  const [showChart, setShowChart] = useState(false); // ✅ NEW

  // Fetch products
  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div>
      {/* ✅ Navbar with chart toggle */}
      <Navbar toggleChart={() => setShowChart(!showChart)} />

      <div className="container">
        <h2>📦 Inventory Dashboard</h2>

        {/* ✅ Dashboard with chart control */}
        <Dashboard products={products} showChart={showChart} />

        {/* Search & Filter */}
        <div className="search-filter">
          <SearchBar setSearch={setSearch} />
          <Filter setFilter={setFilter} />
        </div>

        {/* Add Product */}
        <AddProduct />

        {/* Product List */}
        <ProductList search={search} filter={filter} />
      </div>
    </div>
  );
}
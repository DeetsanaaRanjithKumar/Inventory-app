import { FaBox, FaExclamationTriangle } from "react-icons/fa";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import "../styles/Product.css";

export default function Dashboard({ products, showChart }) { // ✅ added showChart
  const total = products.length;
  const lowStock = products.filter((p) => p.qty < 5).length;

  const data = {
    labels: products.map((p) => p.name),
    datasets: [
      {
        label: "Stock Quantity",
        data: products.map((p) => p.qty),
        backgroundColor: "#4a90e2",
      },
    ],
  };

  return (
    <div>
      {/* ✅ Dashboard Cards */}
      <div className="dashboard">
        <div className="dashboard-card animate">
          <FaBox size={30} />
          <h3>{total}</h3>
          <p>Total Products</p>
        </div>

        <div className="dashboard-card animate">
          <FaExclamationTriangle size={30} color="red" />
          <h3>{lowStock}</h3>
          <p>Low Stock</p>
        </div>
      </div>

      {/* ✅ Chart only shows when button clicked */}
      {showChart && (
        <div className="chart-box animate">
          {products.length === 0 ? (
            <p>No data to display</p>
             ) : ( <Bar data={data} />
          )}
        </div>
    )}
    </div>
  );
}
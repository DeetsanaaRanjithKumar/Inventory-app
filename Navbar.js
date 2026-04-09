import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import "../styles/Product.css";
import "./Navbar.css";

export default function Navbar({ toggleChart }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h3>📦 Inventory App</h3>

      <div style={{ display: "flex", gap: "10px" }}>
        
        {/* 📊 Chart Button */}
        <button className="btn" onClick={toggleChart}>
          📊
        </button>

        {/* 🔐 Logout Button */}
        <button className="btn" onClick={handleLogout}>
          Logout
        </button>

        <button className="btn" onClick={() => navigate("/profile")}>
          Profile
        </button>
      </div>
    </div>
  );
}
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "100px 20px" }}>
      <h1 style={{ fontSize: "80px", marginBottom: "20px" }}>404</h1>
      <h2 style={{ marginBottom: "20px" }}>Oops! Page not found</h2>
      <p style={{ marginBottom: "30px" }}>
        The page you are looking for does not exist.
      </p>
      <Link 
        to="/" 
        style={{
          textDecoration: "none",
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "#fff",
          borderRadius: "5px"
        }}
      >
        Go to Home
      </Link>
    </div>
  );
}

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
    navigate(location.state?.from?.pathname || "/", { replace: true });
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Login Page</h1>
      <div style={styles.card}>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
        <p style={styles.footerText}>
          Don't have an account ?{" "}
          <Link to="/signup" style={styles.link}>
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: { textAlign: "center", marginTop: "40px", fontFamily: "Arial, sans-serif" },
  title: { fontSize: "32px", fontWeight: "bold", marginBottom: "25px" },
  card: {
    width: "500px",
    margin: "0 auto",
    padding: "25px 30px",
    border: "1px solid #000",
    textAlign: "left",
    boxSizing: "border-box",
  },
  label: { display: "block", marginBottom: "6px", fontSize: "15px" },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "18px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    boxSizing: "border-box",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#1652f0",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
  },
  footerText: { textAlign: "center", marginTop: "15px", fontSize: "14px" },
  link: { color: "#2b3fe0", textDecoration: "none" },
};

export default Login;
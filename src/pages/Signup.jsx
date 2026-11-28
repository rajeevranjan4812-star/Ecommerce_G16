import { Link } from "react-router-dom";
import { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup:", { name, email, password });
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Signup Page</h1>
      <div style={styles.card}>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Name</label>
          <input
            type="text"
            placeholder="enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Sign up
          </button>
        </form>
        <p style={styles.footerText}>
          Already have an account ?{" "}
          <Link to="/login" style={styles.link}>
            login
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
    backgroundColor: "#162a56",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
  },
  footerText: { textAlign: "center", marginTop: "15px", fontSize: "14px" },
  link: { color: "#2b3fe0", textDecoration: "none" },
};

export default Signup;
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <NavLink to="/" style={styles.brand}>
          Expense Tracker
        </NavLink>

        <div style={styles.menu}>
          <NavLink
            to="/"
            style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
          >
            Contact
          </NavLink>
          <NavLink
            to="/login"
            style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
          >
            Login
          </NavLink>
          <NavLink to="/signup" style={styles.signupBtn}>
            Sign up
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    borderBottom: "1px solid #eaeaea",
    backgroundColor: "#ffffff",
    padding: "0 40px",
    fontFamily: "Arial, sans-serif",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "70px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  brand: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#0f172a",
    textDecoration: "none",
  },
  menu: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },
  link: {
    fontSize: "15px",
    color: "#4b5563",
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    fontWeight: "500",
  },
  activeLink: {
    fontSize: "15px",
    color: "#2563eb",
    backgroundColor: "#dbeafe",
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    fontWeight: "500",
  },
  signupBtn: {
    fontSize: "15px",
    color: "#ffffff",
    backgroundColor: "#1652f0",
    textDecoration: "none",
    padding: "8px 18px",
    borderRadius: "6px",
    fontWeight: "500",
    display: "inline-block",
  },
};

export default Navbar;


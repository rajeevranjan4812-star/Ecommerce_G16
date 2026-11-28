import React from 'react';

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to Expense Tracker</h1>
      <p style={styles.subtitle}>Track your spending in one simple place.</p>
    </div>
  );
};

const styles = {
  container: {
    padding: "60px 40px",
    maxWidth: "1200px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "40px",
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: "12px",
    marginTop: 0,
  },
  subtitle: {
    fontSize: "18px",
    color: "#64748b",
    margin: 0,
  },
};

export default Home;
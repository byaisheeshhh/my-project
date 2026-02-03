import React from "react";

const BurnSummary = ({ data }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.heading}>🔥 Workout Summary</h3>

      {data ? (
        <>
          <p><strong>{data.exercise}</strong></p>
          <div style={styles.totalBox}>
            <span>Total Burn</span>
            <h2>{data.total.toFixed(2)} cal</h2>
          </div>
        </>
      ) : (
        <p style={{ color: "#999" }}>No workout yet</p>
      )}
    </div>
  );
};

const styles = {
  card: {
    background: "linear-gradient(135deg, #ff5f9e, #ff85b3)",
    padding: "20px",
    borderRadius: "12px",
    width: "280px",
    color: "#fff",
    boxShadow: "0 10px 20px rgba(255,105,180,0.3)"
  },
  heading: { marginBottom: "10px" },
  totalBox: {
    background: "rgba(255,255,255,0.2)",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "10px",
    textAlign: "center"
  }
};

export default BurnSummary;

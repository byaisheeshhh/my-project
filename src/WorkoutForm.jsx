import React, { useState } from "react";

const WorkoutForm = ({ onCalculate, onClear }) => {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [calPerMin, setCalPerMin] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const total = duration * calPerMin;
    onCalculate({ exercise, duration, calPerMin, total });
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.heading}>💗 Workout Details</h3>

      <input
        style={styles.input}
        placeholder="Exercise Name"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />

      <input
        style={styles.input}
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <input
        style={styles.input}
        type="number"
        placeholder="Calories per minute"
        value={calPerMin}
        onChange={(e) => setCalPerMin(e.target.value)}
      />

      <button style={styles.button} onClick={handleSubmit}>
        Calculate
      </button>

      <button style={styles.clearBtn} onClick={onClear}>
        Clear Log
      </button>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    width: "280px",
    boxShadow: "0 10px 20px rgba(255,105,180,0.2)"
  },
  heading: { color: "#ff4d88" },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ffb6c1"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#ff4d88",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px"
  },
  clearBtn: {
    width: "100%",
    padding: "8px",
    marginTop: "8px",
    background: "transparent",
    border: "none",
    color: "#ff4d88",
    cursor: "pointer"
  }
};

export default WorkoutForm;

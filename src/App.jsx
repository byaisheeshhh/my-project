import React, { useState } from "react";
import WorkoutForm from "./WorkoutForm";
import BurnSummary from "./BurnSummary";

const App = () => {
  const [workoutData, setWorkoutData] = useState(null);

  return (
    <div style={styles.app}>
      <h1 style={styles.title}>Fitness Fuel Calculator 💖</h1>
      <p style={styles.subtitle}>
        Enter workout details to calculate calories burned
      </p>

      <div style={styles.container}>
        <WorkoutForm
          onCalculate={setWorkoutData}
          onClear={() => setWorkoutData(null)}
        />
        <BurnSummary data={workoutData} />
      </div>
    </div>
  );
};

const styles = {
  app: {
    minHeight: "100vh",
    background: "#fff0f6",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px"
  },
  title: { color: "#ff4d88" },
  subtitle: { color: "#888", marginBottom: "30px" },
  container: {
    display: "flex",
    gap: "30px"
  }
};

export default App;

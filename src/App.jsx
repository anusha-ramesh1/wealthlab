import { useState } from "react";

function App() {
  const [monthlyInvestment, setMonthlyInvestment] = useState("");
  const [annualReturn, setAnnualReturn] = useState("");
  const [years, setYears] = useState("");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "0f172a",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Wealthlab</h1>

      <p style={{ fontSize: "2rem", opacity: 0.8 }}>
        Model your financial future.
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "300px",
        }}
      >
        <input
          type="number"
          placeholder="Monthly Investment"
          value={monthlyInvestment}
          onChange={(e) => setMonthlyInvestment(e.target.value)}
          style={{ padding: "0.6rem", borderRadius: "6px", border: "none" }}
        />
        <input
          type="number"
          placeholder="Annual Return (%)"
          value={annualReturn}
          onChange={(e) => setAnnualReturn(e.target.value)}
          style={{ padding: "0.6rem", borderRadius: "6px", border: "none" }}
        />
        <input
          type="number"
          placeholder="Investment Duration (Years)"
          value={years}
          onChange={(e) => setYears(e.target.value)}
          style={{ padding: "0.6rem", borderRadius: "6px", border: "none" }}
        />
        <button
          style={{
            padding: "0.7rem",
            borderRadius: "6px",
            border: "none",
            backgroundcolor: "2563eb",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Calculate
        </button>
      </div>
    </div>
  );
}
export default App;

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useState } from "react";

function App() {
  const [monthlyInvestment, setMonthlyInvestment] = useState("");
  const [annualReturn, setAnnualReturn] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);
  const [growthData, setGrowthData] = useState([]);
  const [totalInvested, setTotalInvested] = useState(0);
  const [totalReturns, setTotalReturns] = useState(0);
  const [error, setError] = useState("0");

  function calculateWealth() {
    const P = Number(monthlyInvestment);
    const r = Number(annualReturn) / 100;
    const t = Number(years);

    if (!P || !r || !t) {
      setError("Please fill all the fields with valid values.");
      return;
    }

    if (P <= 0 || r <= 0 || t <= 0) {
      setError("Ensure values greater than 0.");
      return;
    }

    setError("");
    const rate = r / 100;

    let wealth = 0;
    let data = [];
    let invested = 0;

    for (let year = 1; year <= t; year++) {
      for (let month = 1; month <= 12; month++) {
        wealth += P;
        invested += P;
        wealth *= 1 + r / 12;
      }
      data.push({
        year: year,
        value: Number(wealth.toFixed(2)),
      });
    }
    setGrowthData(data);
    setTotalInvested(invested);
    setTotalReturns(wealth - invested);
    setResult(wealth);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0f172a",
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
          onClick={calculateWealth}
          style={{
            padding: "0.7rem",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Calculate
        </button>

        {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}

        {result && (
          <>
            <h2 style={{ marginTop: "1rem" }}>
              Future Wealth: ₹{result.toFixed(2)}
            </h2>
            <p> Total Invested: ₹{totalInvested.toFixed(2)} </p>
            <p> Total Returns: ₹{totalReturns.toFixed(2)} </p>
          </>
        )}
        {growthData.length > 0 && (
          <div style={{ marginTop: "2rem" }}>
            <h3>Growth Over Time</h3>

            <LineChart width={500} height={300} data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis width={80} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" />
            </LineChart>
          </div>
        )}
      </div>
    </div>
  );
}
export default App;

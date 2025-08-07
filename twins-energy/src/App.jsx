import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [data, setData] = useState({
    maquina1: { energy: 0, status: false, isAnomaly: false, history: [] },
    maquina2: { energy: 0, status: false, isAnomaly: false, history: [] },
  });

  function checkAnomaly(history) {
    if (history.length < 10) return false;
    const mean = history.reduce((acc, val) => acc + val, 0) / history.length;
    const variance =
      history.reduce((acc, val) => acc + (val - mean) ** 2, 0) / history.length;
    const stdDev = Math.sqrt(variance);
    const latest = history[history.length - 1];
    const k = 2;
    return latest > mean + k * stdDev || latest < mean - k * stdDev;
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const newState = { ...prev };

        Object.keys(newState).forEach((machine) => {
          const energy = Math.floor(Math.random() * 130) + 20;
          const status = Math.random() > 0.2;
          const history = [...newState[machine].history, energy];
          if (history.length > 30) history.shift();
          const isAnomaly = checkAnomaly(history);

          newState[machine] = { energy, status, isAnomaly, history };
        });

        return newState;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <div className="background-image" />

      <h1 className="app-title">Gêmeos Digitais - Simulação</h1>

      {/* Máquina 1 */}
      <div className="machine-block" style={{ top: "35%", left: "20%" }}>
        <img src="/maquina1.png" className="machine-image" alt="Máquina 1" />
        <div className="machine-info">
          <strong>Máquina 1</strong>
          <br />
          Status: {data.maquina1.status ? "Ligada" : "Desligada"}
          <br />
          Consumo: {data.maquina1.energy} kWh
          <br />
          {data.maquina1.isAnomaly && (
            <span className="anomaly">⚠ Anomalia</span>
          )}
        </div>
      </div>

      {/* Máquina 2 */}
      <div className="machine-block" style={{ top: "35%", left: "60%" }}>
        <img src="/maquina2.png" className="machine-image" alt="Máquina 2" />
        <div className="machine-info">
          <strong>Máquina 2</strong>
          <br />
          Status: {data.maquina2.status ? "Ligada" : "Desligada"}
          <br />
          Consumo: {data.maquina2.energy} kWh
          <br />
          {data.maquina2.isAnomaly && (
            <span className="anomaly">⚠ Anomalia</span>
          )}
        </div>
      </div>
    </div>
  );
}

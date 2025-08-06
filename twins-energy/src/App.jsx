import { useEffect, useState } from "react";
import MachineCard from "./components/MachineCard";
import { checkAnomaly } from "./utils/anomalyDetection";

export default function App() {
  const [data, setData] = useState({
    maquina1: { energy: 0, status: false, isAnomaly: false, history: [] },
    maquina2: { energy: 0, status: false, isAnomaly: false, history: [] },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const newState = { ...prev };

        Object.keys(newState).forEach((machine) => {
          // Simula energia aleatória entre 20 e 150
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
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">Gêmeos Digitais – Simulação</h1>
      <div className="flex gap-6">
        {Object.entries(data).map(([name, info]) => (
          <MachineCard
            key={name}
            name={name}
            energy={info.energy}
            status={info.status}
            isAnomaly={info.isAnomaly}
          />
        ))}
      </div>
    </div>
  );
}

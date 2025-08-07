import { useEffect, useRef } from "react";

export default function Machine({
  name,
  energy,
  status,
  isAnomaly,
  machineColor,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Corpo da máquina
    ctx.fillStyle = machineColor;
    ctx.fillRect(w * 0.1, h * 0.2, w * 0.8, h * 0.6);

    // Tela da máquina
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(w * 0.25, h * 0.3, w * 0.5, h * 0.3);

    // Indicador de status
    ctx.fillStyle = status ? "#10B981" : "#9CA3AF";
    ctx.beginPath();
    ctx.arc(w * 0.85, h * 0.25, 12, 0, 2 * Math.PI);
    ctx.fill();

    // Bordas
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.strokeRect(w * 0.1, h * 0.2, w * 0.8, h * 0.6);
    ctx.strokeRect(w * 0.25, h * 0.3, w * 0.5, h * 0.3);

    // Anomalia: círculo pulsante
    if (isAnomaly) {
      ctx.strokeStyle = "purple";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w * 0.85, h * 0.25, 18, 0, 2 * Math.PI);
      ctx.stroke();
    }
  }, [status, isAnomaly, machineColor]);

  let energyColorClass = "bg-green";
  if (isAnomaly) energyColorClass = "bg-purple-pulse";
  else if (energy >= 120) energyColorClass = "bg-red";
  else if (energy >= 80) energyColorClass = "bg-yellow";

  return (
    <div className="machine-wrapper">
      <canvas
        ref={canvasRef}
        width={160}
        height={160}
        className="machine-canvas"
      />
      <div
        className={`energy-bar ${energyColorClass}`}
        title={`Consumo: ${energy} kWh`}
      />
      <div className="machine-text">
        <strong>{name}</strong>
        <br />
        Status: {status ? "Ligada" : "Desligada"}
        <br />
        Consumo: {energy} kWh
      </div>
    </div>
  );
}

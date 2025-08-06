import EnergyStatusIcon from "./EnergyStatusIcon";

export default function MachineCard({ name, energy, status, isAnomaly }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 w-60 text-center border">
      <h2 className="text-lg font-semibold mb-2">{name}</h2>
      <div className="mb-1">Status: {status ? "Ligada" : "Desligada"}</div>
      <EnergyStatusIcon energy={energy} isAnomaly={isAnomaly} />
      <div className="mt-2 text-sm text-gray-600">Consumo: {energy} kWh</div>
    </div>
  );
}

export default function EnergyStatusIcon({ energy, isAnomaly }) {
  let color = "bg-green-400";
  if (energy >= 80 && energy < 120) color = "bg-yellow-400";
  else if (energy >= 120) color = "bg-red-500";
  if (isAnomaly) color = "bg-purple-600 animate-pulse";

  return <div className={`w-10 h-10 mx-auto mt-3 rounded-full ${color}`}></div>;
}

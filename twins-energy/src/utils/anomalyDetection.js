export function checkAnomaly(values, k = 2) {
  if (values.length < 5) return false;

  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const stdDev = Math.sqrt(
    values.map((v) => (v - avg) ** 2).reduce((a, b) => a + b, 0) / values.length
  );

  const latest = values[values.length - 1];
  const lower = avg - k * stdDev;
  const upper = avg + k * stdDev;

  return latest < lower || latest > upper;
}

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8010/api";

export async function getHealth() {
  const response = await fetch(`${API_URL}/health/`);

  if (!response.ok) {
    throw new Error(`La API respondio con estado ${response.status}`);
  }

  return response.json();
}

export async function fetchGreenRoute(origin: string, destination: string) {
  console.log("📡 Sending request to backend:", { origin, destination });

  const response = await fetch("http://localhost:3000/get-green-route", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ origin, destination }),
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("❌ Backend error:", err);
    throw new Error("Failed to fetch green route");
  }

  const data = await response.json();
  console.log("✅ Backend response received:", data);

  return data;
}

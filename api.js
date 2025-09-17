export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:5000";

export async function api(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    throw new Error(await res.text());
  }
  return res.json();
}
if (!res.ok) {
  console.error("API error:", data);
  throw new Error(data.error || "API failed");
}

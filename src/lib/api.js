// ✅ API base URL
export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE || "http://localhost:5000";

// ✅ General API function
export async function api(path, options = {}, isAdmin = false) {
  try {
    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    };

    // ✅ Add admin secret header if admin call
    if (isAdmin && process.env.NEXT_PUBLIC_ADMIN_SECRET) {
      headers["x-admin-secret"] = process.env.NEXT_PUBLIC_ADMIN_SECRET;
    }

    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    if (!res) throw new Error("No response from backend");

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`Unexpected response from backend: ${text.substring(0, 200)}`);
    }

    if (!res.ok) {
      throw new Error(data.error || data.message || "API request failed");
    }

    return data;
  } catch (err) {
    console.error("API call failed:", err.message || err);
    throw err;
  }
}

// ✅ Health check
export async function checkHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) return false;
    const data = await res.json();
    return data.ok === true;
  } catch (err) {
    console.error("Health check failed:", err.message || err);
    return false;
  }
}

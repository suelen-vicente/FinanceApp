const API_URL = "http://localhost:8080/api";

export function getToken() {
  return localStorage.getItem("token");
}

export default async function request(path, { method = "GET", body, token } = {}) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  // If backend rejects, throw readable error
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Request failed");
  }

  // return json if present
  try {
    return await res.json();
  } catch {
    return null;
  }
}

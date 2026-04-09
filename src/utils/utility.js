const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api";
const SESSION_STORAGE_KEY = "erpSession";

function normalizeRole(role) {
  return String(role || "").toLowerCase();
}

export function getStoredSession() {
  const rawSession = localStorage.getItem(SESSION_STORAGE_KEY);

  if (!rawSession) {
    return null;
  }

  try {
    return JSON.parse(rawSession);
  } catch {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }
}

export function saveSession(session) {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

export async function apiRequest(path, { method = "GET", body, token, headers = {} } = {}) {
  const requestHeaders = {
    ...headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const isFormData = body instanceof FormData;

  if (body && !isFormData) {
    requestHeaders["Content-Type"] = "application/json";
  }

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      mode: "cors",
      headers: requestHeaders,
      ...(body ? { body: isFormData ? body : JSON.stringify(body) } : {}),
    });
  } catch (networkError) {
    const error = new Error(
      `Cannot connect to backend at ${API_BASE_URL}. Start the Spring Boot backend and try again.`
    );
    error.cause = networkError;
    error.status = 0;
    throw error;
  }

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const payload = isJson ? await response.json() : null;

  if (!response.ok) {
    const error = new Error(payload?.message || "Request failed.");
    error.status = response.status;
    throw error;
  }

  return payload;
}

export async function login(userIdOrEmail, password) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: { userIdOrEmail, password },
  });
}

export async function forgotPassword(userIdOrEmail) {
  return apiRequest("/auth/forgot-password", {
    method: "POST",
    body: { userIdOrEmail },
  });
}

export async function getDashboard(role, token) {
  return apiRequest(`/${normalizeRole(role)}/dashboard`, { token });
}

export async function getProfile(role, token) {
  return apiRequest(`/${normalizeRole(role)}/profile`, { token });
}

export async function getSection(role, slug, token) {
  return apiRequest(`/${normalizeRole(role)}/sections/${slug}`, { token });
}

import type {
  LoginSchemaType,
  RegisterSchemaType,
} from "@/lib/schema-validation";

const API_URL = import.meta.env.VITE_BASE_API;

export async function loginUser(input: LoginSchemaType) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || "Failed to login");
  }

  if (json.data) {
    localStorage.setItem("accessToken", json.data);
  }

  return json;
}

export async function registerUser(input: RegisterSchemaType) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || "Failed to register");
  }

  return json;
}

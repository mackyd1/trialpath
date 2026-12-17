const BASE = import.meta.env.VITE_API_URL || "/api";

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json() as Promise<T>;
}

export type Trial = {
  id: string;
  email: string;
  status: string;
  channel: string;
  messages: { id: string; body: string; at: string }[];
  createdAt: string;
};

export const api = {
  start: (email: string) =>
    req<Trial>("/trial", { method: "POST", body: JSON.stringify({ email }) }),
  connect: (id: string) => req<Trial>(`/trial/${id}/connect`, { method: "POST", body: "{}" }),
  publish: (id: string, message: string) =>
    req<Trial>(`/trial/${id}/publish`, {
      method: "POST",
      body: JSON.stringify({ message }),
    }),
  get: (id: string) => req<Trial>(`/trial/${id}`),
  funnel: () => req<Record<string, unknown>>("/funnel"),
};

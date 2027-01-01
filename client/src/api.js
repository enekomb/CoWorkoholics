import { BASE_PATH } from "./basePath";

export const SESSION_EXPIRED = "session-expired";

/** `code` says what went wrong; `fields` has a code for each wrong field of a form. */
export class ApiError extends Error {
  constructor({ code = "unexpected", fields = {}, details = {} } = {}) {
    super(code);
    this.code = code;
    this.fields = fields;
    this.details = details;
  }
}

async function request(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(`${BASE_PATH}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      credentials: "same-origin",
    });
  } catch {
    throw new ApiError({ code: "offline" });
  }
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (response.ok) return data;
  if (response.status === 401) window.dispatchEvent(new Event(SESSION_EXPIRED));
  throw new ApiError(data ?? {});
}

export const api = {
  fetchSession: () => request("/users/session"),
  signIn: (person) => request("/users/session", { method: "POST", body: person }),
  signOut: () => request("/users/session", { method: "DELETE" }),
  fetchRooms: () => request("/rooms"),
  fetchEvents: (from, to) => request(`/events?from=${from.toISOString()}&to=${to.toISOString()}`),
  createEvent: (booking) => request("/events", { method: "POST", body: booking }),
  cancelEvent: (id) => request(`/events/${id}`, { method: "DELETE" }),
};

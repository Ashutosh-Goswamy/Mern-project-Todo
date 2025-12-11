// use explicit VITE_API_URL when set; otherwise use relative path so Vite proxy handles /api calls
const BASE = (import.meta.env.VITE_API_URL ?? "").trim();

async function request(path, options = {}) {
  const url = `${BASE}${path}`;
  console.log(
    "[ItemService] ->",
    options.method || "GET",
    url,
    options.body ? JSON.parse(options.body) : ""
  );
  let res;
  try {
    res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (networkErr) {
    console.error("[ItemService] network error:", networkErr);
    const err = new Error(
      "Network error: " + (networkErr.message || networkErr)
    );
    err.body = null;
    throw err;
  }

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (parseErr) {
    data = text;
  }

  if (!res.ok) {
    const message =
      data && typeof data === "object" && data.message
        ? data.message
        : typeof data === "string"
        ? data
        : `Request failed: ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.body = data;
    throw err;
  }

  return data;
}

export async function getItemsFromServer() {
  const data = await request("/api/todo", { method: "GET" });
  return Array.isArray(data)
    ? data.map((d) => ({
        id: d._id ?? d.id,
        task: d.task ?? d.name ?? d.title ?? "",
        date: d.date
          ? new Date(d.date).toISOString().split("T")[0]
          : d.dueDate ?? "",
        completed: d.completed ?? false,
        ...d,
      }))
    : [];
}

export async function addItemToServer(name, dueDate) {
  const body = { task: name, date: dueDate || new Date().toISOString() };
  const saved = await request("/api/todo", {
    method: "POST",
    body: JSON.stringify(body),
  });
  return {
    id: saved._id ?? saved.id,
    task: saved.task ?? name,
    date: saved.date
      ? new Date(saved.date).toISOString().split("T")[0]
      : dueDate ?? "",
    completed: saved.completed ?? false,
    ...saved,
  };
}

export async function deleteItemFromServer(id) {
  await request(`/api/todo/${encodeURIComponent(id)}`, { method: "DELETE" });
  return id;
}

export async function toggleCompleteOnServer(id) {
  const updated = await request(`/api/todo/${id}/toggle`, {
    method: "PATCH",
  });
  return {
    id: updated._id,
    task: updated.task,
    date: updated.date
      ? new Date(updated.date).toISOString().split("T")[0]
      : "",
    completed: updated.completed,
    ...updated,
  };
}

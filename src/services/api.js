const API = "https://tu-backend.up.railway.app";

export const getItems = async () => {
  const res = await fetch(`${API}/items`);
  return res.json();
};

export const createItem = async (item) => {
  return fetch(`${API}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
};

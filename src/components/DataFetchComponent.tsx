import { useState, useEffect } from "react";
import type { UsersResponse } from "../types/dataFetch";

export default function DataFetchComponent() {
  const [data, setData] = useState<UsersResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/data.json", { headers: { "Cache-Control": "no-cache" } })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p style={{ color: "crimson" }}>Error: {error}</p>;
  if (!data) return null;

  return (
    <>
      <div>
        <h2>Users ({data.meta?.count})</h2>
        <ul>
          {data.users.map((u) => (
            <li key={u.id}>
              <strong>{u.name}</strong> — {u.role}
            </li>
          ))}
        </ul>
        <small>
          Generated at: {new Date(data.meta.generatedAt).toLocaleString()}
        </small>
      </div>
    </>
  );
}

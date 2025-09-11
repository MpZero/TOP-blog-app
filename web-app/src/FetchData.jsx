import { useState, useEffect } from "react";

export default function FetchData({ id }) {
  const [data, setData] = useState(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const endpoint = id ? `${apiUrl}/posts/${id}` : `${apiUrl}/posts`;
    fetch(endpoint)
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(setData)
      .catch(console.error);
  }, [apiUrl, id]);

  if (!data) return <p>Loading...</p>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

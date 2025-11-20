import { useState, useEffect } from "react";

export default function useFetchPosts(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const endpoint = id ? `${apiUrl}/posts/${id}` : `${apiUrl}/`;
    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((res) => {
        setData(id ? res.post : res.posts || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [apiUrl, id]);

  return { data, setData, loading };
}

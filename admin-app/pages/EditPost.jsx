import { useState, useEffect } from "react";
import { useParams } from "react-router";
import TinyMCE from "../tinyMCE/TinyMCE";

const apiUrl = import.meta.env.VITE_API_URL;

export default function EditPost() {
  const token = localStorage.getItem("token");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  useEffect(() => {
    const endpoint = `${apiUrl}/posts/${id}`;
    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((res) => {
        setTitle(res.post.title);
        setContent(res.post.content);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handlePost = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${apiUrl}/posts/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Post updated successfully:", data);
      } else {
        console.error("Update failed:", response.statusText);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form onSubmit={handlePost}>
      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-2 p-2 w-full border rounded text-black"
        required
      />
      <TinyMCE content={content} onChange={setContent} />
      <button
        className="mt-2 px-4 py-1 bg-green-500 rounded hover:bg-green-600"
        type="submit"
      >
        Save
      </button>
    </form>
  );
}

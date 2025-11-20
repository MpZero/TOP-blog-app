import { useState } from "react";
import TinyMCE from "../tinyMCE/TinyMCE";
const apiUrl = import.meta.env.VITE_API_URL;
import { readCookie } from "../src/helpers/getCookie";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [token, setToken] = useState("");

  const handlePost = async (e) => {
    e.preventDefault();
    setToken(await readCookie());

    try {
      const response = await fetch(`${apiUrl}/posts/new`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({ title, content }),
      });
      console.log(`response`, response);

      if (response.ok) {
        const data = await response.json();
        console.log("post created successfully:", data);
        setTitle("");
        setContent("");
        window.location.href = "http://localhost:5173";
      } else {
        console.error("post failed:", response.statusText);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  return (
    <form onSubmit={handlePost}>
      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-2 p-2 w-full border rounded bg-white text-black"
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

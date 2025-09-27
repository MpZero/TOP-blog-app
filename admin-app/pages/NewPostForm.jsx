import { useState } from "react";
import TinyMCE from "../tinyMCE/TinyMCE";
const apiUrl = import.meta.env.VITE_API_URL;

export default function NewPostForm() {
  const token = localStorage.getItem("token");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handlePost = async (e) => {
    e.preventDefault();
    console.log(JSON.stringify({ title, content }));

    try {
      const response = await fetch(`${apiUrl}/posts/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("post created successfully:", data);
        setTitle("");
        setContent("");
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

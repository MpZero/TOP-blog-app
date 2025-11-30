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
    <form
      className="flex flex-col gap-2  bg-stone-800 rounded p-2"
      onSubmit={handlePost}
    >
      <label htmlFor="title" className="font-bold">
        Title
      </label>

      <input
        type="text"
        placeholder="Post title"
        value={title}
        id="title"
        onChange={(e) => setTitle(e.target.value)}
        className=" p-2 text-xs border rounded bg-white text-black"
        required
      />
      <label htmlFor="content" className="font-bold">
        Content
      </label>
      <TinyMCE content={content} onChange={setContent} />
      <button
        className=" flex-1 p-1 rounded text-center font-bold cursor-pointer bg-green-600 hover:bg-green-500
         hover:-translate-y-0.5 transition-all duration-400 ease-in-out 
        "
        type="submit"
      >
        Save post
      </button>
    </form>
  );
}

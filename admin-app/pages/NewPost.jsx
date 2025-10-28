import { useState } from "react";
import TinyMCE from "../tinyMCE/TinyMCE";
import { useEffect } from "react";
const apiUrl = import.meta.env.VITE_API_URL;

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => {
    console.log(document.cookie);

    try {
      const getCookie = (name) => {
        const cookies = document.cookie.split(";");
        for (let i = 0; i < cookies.length; i++) {
          let cookie = cookies[i].trim();
          if (cookie.startsWith(name + "=")) {
            return cookie.substring(name.length + 1, cookie.length);
          }
        }
        return null;
      };

      const readCookie = () => {
        const token = getCookie("token");
        setToken(token);
        console.log("My cookie value:", token);
      };

      readCookie();
    } catch (error) {
      console.log(error);
    }
    console.log(`Bearer ${token}`);
  }, [token]);

  const handlePost = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${apiUrl}/posts`, {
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

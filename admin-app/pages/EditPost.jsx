import { useState, useEffect } from "react";
import { useParams } from "react-router";
import TinyMCE from "../tinyMCE/TinyMCE";
import { readCookie } from "../src/helpers/getCookie";

const apiUrl = import.meta.env.VITE_API_URL;

export default function EditPost() {
  const [token, setToken] = useState("");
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

  const editPost = async (e) => {
    e.preventDefault();
    setToken(await readCookie());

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
        window.location.href = `http://localhost:5173/posts/${id}`;
      } else {
        console.error("Update failed:", response.statusText);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form
      onSubmit={editPost}
      className="flex flex-col gap-2  bg-stone-800 rounded p-2"
    >
      <label htmlFor="title" className="font-bold">
        Title
      </label>
      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        id="title"
        className=" p-2 text-xs border rounded bg-white text-black"
        required
      />
      <label htmlFor="content" className="font-bold">
        Content
      </label>
      <TinyMCE content={content} onChange={setContent} />
      <button
        className="flex-1 p-1 rounded text-center font-bold cursor-pointer bg-green-600 hover:bg-green-500
         hover:-translate-y-0.5 transition-all duration-400 ease-in-out "
        type="submit"
      >
        Update post
      </button>
    </form>
  );
}

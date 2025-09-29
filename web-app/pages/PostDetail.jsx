import { useState } from "react";
import { redirect, useParams } from "react-router";
import parse from "html-react-parser";
import useFetchPosts from "../src/hooks/useFetchPosts";

export default function PostDetail() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const { id } = useParams();
  const { data: post, loading } = useFetchPosts(id);
  const [message, setMessage] = useState("");
  const [editCommentId, setEditCommentId] = useState(null);
  const [editContent, setEditContent] = useState("");

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;

  // const username = localStorage.getItem("username");
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(`${apiUrl}/posts/${id}/comment/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: message }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Comment posted successfully:", data);
      } else {
        console.error("comment failed:", response.statusText);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  const handleUpdateComment = async (cid) => {
    try {
      const response = await fetch(
        `${apiUrl}/posts/${id}/comment/${cid}/update`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ content: editContent }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Comment updated successfully:", data);
        setEditCommentId(null);
      } else {
        console.log("Failed to update comment", response.statusText);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  const handleDeletePost = async (id) => {
    console.log(`delete post `, id);

    try {
      const response = await fetch(`${apiUrl}/posts/${id}/delete`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        redirect("/");
      } else {
        console.error("Failed to delete post:", response.statusText);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteComment = async (cid) => {
    try {
      const response = await fetch(
        `${apiUrl}/posts/${id}/comment/${cid}/delete`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        console.log("Comment deleted successfully:", data);
      } else {
        console.error("Failed to delete comment:", response.statusText);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  return (
    <article className="bg-stone-800 p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      {parse(post.content)}

      <div className="flex gap-2 mb-6">
        <a
          className="px-3 py-1 bg-blue-600 rounded hover:bg-blue-500"
          href={`http://localhost:5174/posts/${post.id}/update`}
        >
          {" "}
          Update
        </a>
        <button
          onClick={() => {
            handleDeletePost(post.id);
          }}
          className="px-3 py-1 bg-red-600 rounded hover:bg-red-500"
        >
          Delete
        </button>
      </div>

      <section>
        <div>
          {post.comments.length == 0 ? (
            <h2 className="text-xl font-semibold mb-2">No comments yet!</h2>
          ) : (
            <h2 className="text-xl font-semibold mb-2">Comments</h2>
          )}
        </div>

        <ul className="space-y-2">
          {post.comments?.map((c) => {
            const isOwner = userId == c.user.id;
            const isEditing = editCommentId === c.id;
            return (
              <li key={c.id} className="bg-stone-700 p-2 rounded">
                <p className="text-stone-200">
                  Posted {new Date(c.date).toLocaleDateString()}
                </p>
                <p className="text-stone-200">By: {c.user.name}</p>

                {isEditing ? (
                  <textarea
                    className="w-full bg-white text-black p-1 rounded"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                  />
                ) : (
                  <p className="text-stone-200">{c.content}</p>
                )}

                {isOwner && (
                  <div className="flex gap-2 mt-1">
                    {isEditing ? (
                      <button
                        onClick={() => handleUpdateComment(c.id)}
                        className="text-sm text-green-400 hover:underline"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditCommentId(c.id);
                          setEditContent(c.content);
                        }}
                        className="text-sm text-blue-400 hover:underline"
                      >
                        Edit
                      </button>
                    )}

                    <button
                      onClick={() => handleDeleteComment(c.id)}
                      className="text-sm text-red-400 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </li>
            );
          })}
          <form onSubmit={handleSubmit}>
            <textarea
              className="bg-white"
              name="text"
              id="text"
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
            <button type="submit">submit message</button>
          </form>
        </ul>
      </section>
    </article>
  );
}

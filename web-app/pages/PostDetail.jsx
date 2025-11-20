import { useState } from "react";
import { useParams } from "react-router";
import parse from "html-react-parser";
import useFetchPosts from "../src/hooks/useFetchPosts";
import {
  postComment,
  handleDeleteComment,
  handleDeletePost,
  updateComment,
} from "../src/api/api";

export default function PostDetail() {
  const { id } = useParams();
  const { data: post, setData: setPost, loading } = useFetchPosts(id);
  const [message, setMessage] = useState("");
  const [updateCommentId, setUpdateCommentId] = useState(null);
  const [updatedComment, setUpdatedComment] = useState("");
  const currentUserId = localStorage.getItem("userId");
  const currentUserName = localStorage.getItem("username");

  const handlePostComment = async (event, message, id) => {
    event.preventDefault();
    const newComment = await postComment(message, id);

    const commentWithUser = {
      ...newComment.comment,
      user: {
        id: currentUserId,
        name: currentUserName,
      },
    };

    if (post && setPost) {
      setPost({
        ...post,
        comments: [...post.comments, commentWithUser],
      });
      setMessage("");
    }
  };

  const handleUpdateComment = async (
    event,
    updatedComment,
    commentId,
    postId
  ) => {
    event.preventDefault();

    const editedComment = await updateComment(
      updatedComment,
      commentId,
      postId
    );

    const comment = {
      ...editedComment.comment,
      user: {
        id: currentUserId,
        name: currentUserName,
      },
    };

    const updatedArray = await post.comments.map((item) => {
      if (item.id === comment.id) {
        return comment;
      }
      return item;
    });

    if (setPost) {
      setPost({
        ...post,
        comments: updatedArray,
      });

      setUpdateCommentId(null);
      setUpdatedComment("");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <article className="bg-stone-800 p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      {parse(post.content)}

      <div className="flex gap-2 mb-6">
        <a
          className="px-3 py-1 bg-blue-600 rounded hover:bg-blue-500"
          href={`http://localhost:5174/posts/${post.id}`}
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
            const isOwner = currentUserId == c.user.id;
            const isEditing = updateCommentId === c.id;
            return (
              <li key={c.id} className="bg-stone-700 p-2 rounded">
                <p className="text-stone-200">
                  Posted {new Date(c.date).toLocaleDateString()}
                </p>
                <p className="text-stone-200">By: {c.user.name}</p>

                {isEditing ? (
                  <textarea
                    className="w-full bg-white text-black p-1 rounded"
                    value={updatedComment}
                    onChange={(e) => setUpdatedComment(e.target.value)}
                  />
                ) : (
                  <p className="text-stone-200">{c.content}</p>
                )}

                {isOwner && (
                  <div className="flex gap-2 mt-1">
                    {isEditing ? (
                      <button
                        onClick={(event) =>
                          handleUpdateComment(
                            event,
                            updatedComment,
                            c.id,
                            post.id
                          )
                        }
                        className="text-sm text-green-400 hover:underline"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setUpdateCommentId(c.id);
                          setUpdatedComment(c.content);
                        }}
                        className="text-sm text-blue-400 hover:underline"
                      >
                        Edit
                      </button>
                    )}

                    <button
                      onClick={() => handleDeleteComment(id, c.id)}
                      className="text-sm text-red-400 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </li>
            );
          })}
          <form
            onSubmit={(event) => handlePostComment(event, message, post.id)}
          >
            <textarea
              className="bg-white text-black"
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

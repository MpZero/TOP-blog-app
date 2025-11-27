import { useState } from "react";
import { useParams } from "react-router";
import parse from "html-react-parser";
import useFetchPosts from "../src/hooks/useFetchPosts";
import {
  postComment,
  deleteComment,
  handleDeletePost,
  updateComment,
} from "../src/api/api";

export default function PostDetail() {
  const { id } = useParams();
  const { data: post, setData: setPost, loading } = useFetchPosts(id);
  const [comment, setComment] = useState("");
  const [updateCommentId, setUpdateCommentId] = useState(null);
  const [updatedComment, setUpdatedComment] = useState("");
  const currentUserId = localStorage.getItem("userId");
  const currentUserName = localStorage.getItem("username");
  const role = localStorage.getItem("role");
  const isAdmin = role == "admin";

  const handlePostComment = async (event, comment, id) => {
    event.preventDefault();
    const newComment = await postComment(comment, id);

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
      setComment("");
    }
  };

  const handleUpdateComment = async (commentId, postId) => {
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

  const handleDeleteComment = async (id, commentId) => {
    console.log(id, commentId);

    const deletedComment = await deleteComment(id, commentId);
    console.log(`handleDeleteComment`, deletedComment.comment);

    const updatedArray = await post.comments.filter(
      (item) => item.id !== deletedComment.comment.id
    );

    if (setPost) {
      setPost({
        ...post,
        comments: updatedArray,
      });
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <article className="flex flex-col p-2 bg-stone-800  rounded shadow">
      <div className="bg-stone-700 rounded p-1 mb-2 ">
        <h1 className="text-3xl font-bold mb-0.5">{post.title}</h1>
        <div className="text-xs  bg-stone-600 p-1 rounded">
          {parse(post.content)}
        </div>
      </div>

      <div className="flex flex-1 gap-2 mb-4">
        <a
          className="flex-1 px-3 py-1 bg-blue-600 rounded hover:bg-blue-500  hover:-translate-y-0.5 transition-all duration-400 ease-in-out"
          href={`http://localhost:5174/posts/${post.id}`}
        >
          {" "}
          Update
        </a>
        <button
          onClick={() => {
            handleDeletePost(post.id);
          }}
          className="flex-1 px-3 py-1 bg-red-600 rounded hover:bg-red-500 cursor-pointer
          hover:-translate-y-0.5 transition-all duration-400 ease-in-out"
        >
          Delete
        </button>
      </div>

      <section>
        <div>
          {post.comments.length == 0 ? (
            <p className=" font-semibold mb-2">No comments yet!</p>
          ) : (
            <p className="text-xl font-semibold mb-2">Comments</p>
          )}
        </div>

        <ul className="space-y-2">
          {post.comments?.map((c) => {
            const isOwner = currentUserId == c.user.id;
            const isEditing = updateCommentId === c.id;
            return (
              <li
                key={c.id}
                className="bg-stone-700 p-2 rounded text-xs flex flex-col gap-0.5"
              >
                <p className="text-stone-200">
                  Posted {new Date(c.date).toLocaleDateString()}
                </p>
                <div className="text-stone-200 flex gap-0.5 border-b-1 border-stone-600">
                  By: <p className="font-bold">{c.user.name}</p>
                </div>
                {isEditing ? (
                  <textarea
                    className="bg-white text-stone-800 p-1 rounded "
                    value={updatedComment}
                    onChange={(e) => setUpdatedComment(e.target.value)}
                  />
                ) : (
                  <p className="text-stone-200">{c.content}</p>
                )}
                {(isOwner || isAdmin) && (
                  <div className="flex gap-2 mt-1">
                    {isOwner && (
                      <>
                        {isEditing ? (
                          <button
                            onClick={() => handleUpdateComment(c.id, post.id)}
                            className="flex-1 px-3 py-1 
                            bg-emerald-600 rounded hover:bg-emerald-500 hover:-translate-y-0.5 transition-all duration-400 ease-in-out cursor-pointer"
                          >
                            Save
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setUpdateCommentId(c.id);
                              setUpdatedComment(c.content);
                            }}
                            className="flex-1 px-3 py-1 bg-blue-600 rounded hover:bg-blue-500 cursor-pointer  hover:-translate-y-0.5 transition-all duration-400 ease-in-out"
                          >
                            Edit
                          </button>
                        )}
                      </>
                    )}
                    <button
                      onClick={() => handleDeleteComment(id, c.id)}
                      className="flex-1 px-3 py-1 bg-red-600 rounded hover:bg-red-500 cursor-pointer hover:-translate-y-0.5 transition-all duration-400 ease-in-out"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </li>
            );
          })}
          <form
            onSubmit={(event) => handlePostComment(event, comment, post.id)}
            className="flex flex-col flex-1 gap-2"
          >
            <p className="text-xs font-bold">Add a new comment!</p>
            <textarea
              className="bg-white  p-1 text-xs text-stone-800 rounded"
              name="text"
              id="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
            <button
              type="submit"
              className="flex-1 px-3 py-1 text-center bg-emerald-600 rounded hover:bg-emerald-500  hover:-translate-y-0.5 transition-all duration-400 ease-in-out cursor-pointer"
            >
              Submit comment
            </button>
          </form>
        </ul>
      </section>
    </article>
  );
}

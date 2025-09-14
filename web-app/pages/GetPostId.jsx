// pages/GetPostId.jsx
import { useParams } from "react-router-dom";
import useFetchPosts from "../hooks/useFetchPosts";

export default function GetPostId() {
  const { id } = useParams();
  const { data: post, loading } = useFetchPosts(id);

  if (loading) return <p>Loading...</p>;

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

import { useParams } from "react-router";
import useFetchPosts from "../src/hooks/useFetchPosts";

export default function PostDetail() {
  const { id } = useParams();
  const { data: post, loading } = useFetchPosts(id);

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;
  // console.log(post);

  return (
    <article className="bg-stone-800 p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="mb-6">{post.content}</p>

      <div className="flex gap-2 mb-6">
        <button className="px-3 py-1 bg-blue-600 rounded hover:bg-blue-500">
          Edit
        </button>
        <button className="px-3 py-1 bg-red-600 rounded hover:bg-red-500">
          Delete
        </button>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-2">Comments</h2>
        <ul className="space-y-2">
          {post.comments?.map((c) => (
            <li key={c.id} className="bg-stone-700 p-2 rounded">
              <p className="text-stone-200">
                Posted {new Date(c.date).toLocaleDateString()}
              </p>
              <p className="text-stone-200">By: {c.userId}</p>
              <p className="text-stone-200">{c.content}</p>
              <div className="flex gap-2 mt-1">
                <button className="text-sm text-blue-400 hover:underline">
                  Edit
                </button>
                <button className="text-sm text-red-400 hover:underline">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

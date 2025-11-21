import { Link } from "react-router";
import useFetchPosts from "../src/hooks/useFetchPosts";

export default function Home() {
  const { data: posts, loading } = useFetchPosts();
  // const posts = [];
  // const loading = true;
  const role = localStorage.getItem("role");
  console.log(role);

  console.log(posts);

  function stripHtmlTags(htmlString) {
    if (!htmlString || typeof htmlString !== "string") {
      return "";
    }
    return htmlString.replace(/(<([^>]+)>)/gi, "");
  }
  if (loading) return <p>Loading...</p>;

  if (!posts?.length) return <p>No posts yet.</p>;

  return (
    <div className="grid gap-4">
      {role === "admin" ? (
        <>
          <a
            href="http://localhost:5174/posts/new"
            className=" bg-blue-500 hover:bg-emerald-400 hover:-translate-y-0.5 transition-all duration-400 ease-in-out  p-4 rounded"
          >
            Create post
          </a>
        </>
      ) : null}
      {posts.map((post) => (
        <article
          key={post.id}
          className="bg-stone-800 p-4 rounded-xl shadow hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
          <p className="text-stone-300 mb-4 ">
            Published {new Date(post.date).toLocaleDateString()}
          </p>

          <p className="text-stone-300 mb-4 line-clamp-3">
            {stripHtmlTags(post.content)}
          </p>
          <div className="flex gap-2">
            <Link
              to={`/posts/${post.id}`}
              className="px-3 py-1 bg-emerald-600 rounded hover:bg-emerald-500  hover:-translate-y-0.5 transition-all duration-400 ease-in-out"
            >
              Read more
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

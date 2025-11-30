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

  if (!posts?.length)
    return <p className="font-bold text-center">No posts yet.</p>;

  return (
    <div className="flex flex-col gap-4 md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
      {role === "admin" ? (
        <>
          <a
            href="http://localhost:5174/posts/new"
            className=" bg-blue-500 hover:bg-blue-400 hover:-translate-y-0.5 transition-all duration-400 ease-in-out p-2 rounded text-center font-bold col-span-full md:p-4"
          >
            Create post
          </a>
        </>
      ) : null}
      {posts.map((post) => (
        <article key={post.id} className="bg-stone-800 p-4 rounded-xl ">
          <p className="text-stone-300  text-xs ">
            Published {new Date(post.date).toLocaleDateString()}
          </p>
          <h2 className="text-2xl font-semibold">{post.title}</h2>

          <p className="text-stone-300 mb-4 line-clamp-1">
            {stripHtmlTags(post.content)}
          </p>
          <div className="flex gap-2">
            <Link
              to={`/posts/${post.id}`}
              className="flex-1 px-3 py-1 text-center bg-emerald-600 rounded hover:bg-emerald-500  hover:-translate-y-0.5 transition-all duration-400 ease-in-out "
            >
              Read more
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

import NewPostForm from "../pages/NewPostForm";
import EditPostForm from "../pages/EditPostForm";

const routes = [
  { path: "posts", element: <NewPostForm /> },
  { path: "posts/:id", element: <EditPostForm /> },
];

export default routes;

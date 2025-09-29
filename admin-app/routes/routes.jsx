import NewPostForm from "../pages/NewPostForm";
import EditPostForm from "../pages/EditPostForm";

const routes = [
  { path: "posts/create", element: <NewPostForm /> },
  { path: "/posts/:id/update", element: <EditPostForm /> },
  // { path: "/posts/:id/delete", element: <DeletePost /> },
];

export default routes;

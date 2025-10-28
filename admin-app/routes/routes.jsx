import NewPost from "../pages/NewPost";
import EditPost from "../pages/EditPost";
import Login from "../pages/Login";

const routes = [
  { path: "login", element: <Login /> },
  { path: "posts/new", element: <NewPost /> },
  { path: "posts/:id", element: <EditPost /> },
];

export default routes;

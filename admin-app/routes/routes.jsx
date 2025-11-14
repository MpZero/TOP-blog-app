import Layout from "../pages/Layout";
import NewPost from "../pages/NewPost";
import EditPost from "../pages/EditPost";

const routes = [
  {
    element: <Layout />,
    children: [
      { path: "posts/new", element: <NewPost /> },
      { path: "posts/:id", element: <EditPost /> },
    ],
  },
];

export default routes;

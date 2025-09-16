import Layout from "../pages/Layout";
import Home from "../pages/Home";
import PostDetail from "../pages/PostDetail";

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts/:id", element: <PostDetail /> },
    ],
  },
];

export default routes;

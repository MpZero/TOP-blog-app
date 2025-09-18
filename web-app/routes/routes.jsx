import Layout from "../pages/Layout";
import Home from "../pages/Home";
import PostDetail from "../pages/PostDetail";
import Login from "../pages/Login";
// import Register from "../pages/Register";

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      // { path: "register", element: <Register /> },
      { path: "posts/:id", element: <PostDetail /> },
    ],
  },
];

export default routes;

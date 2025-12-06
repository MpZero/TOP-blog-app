import Layout from "../pages/Layout";
import NewPost from "../pages/NewPost";
import EditPost from "../pages/EditPost";
import ReqAuth from "../auth/ReqAuth";

const routes = [
  {
    element: <Layout />,
    children: [
      {
        element: <ReqAuth />,
        children: [
          { path: "posts/new", element: <NewPost /> },
          { path: "posts/:id", element: <EditPost /> },
        ],
      },
    ],
  },
];
export default routes;

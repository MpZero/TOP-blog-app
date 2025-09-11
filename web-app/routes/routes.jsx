import GetPosts from "../pages/GetPosts";
import GetPostId from "../pages/GetPostId";

const routes = [
  {
    path: "/posts",
    element: <GetPosts />,
  },
  {
    path: "/posts/:id",
    element: <GetPostId />,
  },
];

export default routes;

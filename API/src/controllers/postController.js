const {
  createPost,
  findPosts,
  findPost,
  deletePostQuery,
} = require("../../prisma/queries/postQueries");

async function getPosts(req, res) {
  try {
    const posts = await findPosts();
    if (posts) {
      res.json({
        message: "All Posts",
        posts: posts,
      });
    } else {
      res.status(400).json({
        message: "There are no Posts yet.",
      });
    }
  } catch (error) {
    res.status(400).json({
      message: "Couldn't get Posts.",
    });
  }
}

async function getPostInfo(req, res) {
  const postId = parseInt(req.params.id);
  try {
    if (postId) {
      const post = await findPost(postId);
      res.status(200).json({ message: `found post: ${post.title}`, post });
    }
  } catch (error) {
    res.status(400).json({
      message: "Couldn't find the Post.",
    });
  }
}

async function postPosts(req, res) {
  try {
    const { title, content } = req.body;
    const { id } = req.user;
    if (title && content && id) {
      const post = await createPost(id, title, content);
      console.log(post);
      res.status(201).json({
        message: "Post created succesfully.",
        post: post,
      });
    } else {
      res.status(400).json({
        message: `Post is incomplete.`,
      });
    }
  } catch (error) {
    res.status(400).json({
      message: "Couldn't create a Post.",
    });
  }
}

// async function updatePostInfo(req, res) {}

async function deletePost(req, res) {
  try {
    const postId = parseInt(req.params.id);
    if (postId) {
      const { title } = await deletePostQuery(postId);
      res.status(200).json({ message: `Deleted Post: ${title}.` });
    } else {
      res.status(400).json({
        message: `Couldn't find Post to delete`,
      });
    }
  } catch (error) {
    res.status(400).json({
      message: "Couldn't delete the Post.",
    });
  }
}

module.exports = { getPosts, postPosts, getPostInfo, deletePost };
// getPostInfo,
// updatePostInfo,
// deletePost,

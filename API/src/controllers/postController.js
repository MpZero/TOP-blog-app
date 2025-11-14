const {
  createPost,
  findPosts,
  findPost,
  deletePostQuery,
  updatePostQuery,
} = require("../../prisma/queries/postQueries");

async function getPosts(req, res) {
  try {
    const posts = await findPosts();
    if (posts) {
      res.status(200).json({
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
  console.log(`postposts`);

  const authorId = req.user.id;

  try {
    const title = req.body.title;
    const content = req.body.content;
    console.log(`postPosts title`, title, `content`, content);
    if (title && content) {
      const post = await createPost(authorId, title, content);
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
async function updatePostInfo(req, res) {
  console.log(`updatepostinfo`);

  try {
    const postId = Number(req.params.id);
    if (!postId) {
      return res.status(400).json({ message: "Invalid Post ID." });
    }

    const newPost = req.body;
    if (!newPost || Object.keys(newPost).length === 0) {
      return res.status(400).json({ message: "No data provided to update." });
    }

    const post = await updatePostQuery(postId, newPost);

    if (!post) {
      return res
        .status(404)
        .json({ message: `Post with ID ${postId} not found.` });
    }

    res.status(200).json({
      message: `Updated Post: ${post.title}`,
      post,
    });
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({
      message: "Internal Server Error. Couldn't update the Post.",
    });
  }
}

module.exports = {
  getPosts,
  postPosts,
  getPostInfo,
  deletePost,
  updatePostInfo,
};

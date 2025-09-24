const {
  createComment,
  updateCommentQuery,
  deletecommentQuery,
} = require("../../prisma/queries/commentQueries.js");

async function postComment(req, res) {
  try {
    const content = req.body.content;
    const postId = Number(req.params.id);
    const userId = req.user.id;
    console.log(`content:`, content, `postId:`, postId, `userId:`, userId);

    if (!postId) {
      return res.status(400).json({ message: "Invalid Post ID." });
    }

    if (!content || Object.keys(content).length === 0) {
      return res
        .status(400)
        .json({ message: "No data provided to post a comment." });
    }

    const comment = await createComment(content, userId, postId);
    // console.log(`Comment returned: `, comment);

    res.status(200).json({
      message: `Posted comment: ${comment.content}`,
    });
  } catch (error) {
    console.error("Error posting comment:", error);
    res.status(500).json({
      message: "Internal Server Error. Couldn't create the comment.",
    });
  }
}
async function updateComment(req, res) {
  try {
    const content = req.body.content;
    const commentId = Number(req.params.cid);
    console.log(`content: `, content, `commentId:`, commentId);

    if (!commentId || isNaN(commentId) || commentId <= 0) {
      return res.status(400).json({ message: "Invalid Comment ID." });
    }

    if (!content || typeof content !== "string" || content.trim() === "") {
      return res
        .status(400)
        .json({ message: "No data provided to update comment." });
    }

    const newComment = await updateCommentQuery(content.trim(), commentId);
    // console.log(newComment);

    res.status(200).json({
      message: `Update successful! New comment: ${newComment.content}`,
    });
  } catch (error) {
    console.error("Error updating comment:", error);
    res.status(500).json({
      message: "Internal Server Error. Couldn't update the comment.",
    });
  }
}
async function deleteComment(req, res) {
  try {
    const commentId = Number(req.params.cid);
    console.log(commentId);

    if (!commentId || isNaN(commentId) || commentId <= 0) {
      return res.status(400).json({ message: "Invalid Post ID." });
    }
    await deletecommentQuery(commentId);
  } catch (error) {
    console.error("Error deleting comment:", error);
    res.status(500).json({
      message: "Internal Server Error. Couldn't delete the comment.",
    });
  }
}

module.exports = { postComment, updateComment, deleteComment };

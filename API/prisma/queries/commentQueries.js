const prisma = require("../prismaClient");

async function createComment(content, userId, postId) {
  const comment = await prisma.comment.create({
    data: {
      postId: postId,
      content: content,
      userId: userId,
    },
  });
  return comment;
}

async function updateCommentQuery(content, commentId) {
  const comment = await prisma.comment.update({
    where: {
      id: commentId,
    },
    data: {
      content: content,
    },
  });
  return comment;
}

async function deletecommentQuery(id) {
  const comment = await prisma.comment.delete({
    where: {
      id: id,
    },
  });
  // console.log(`succesfuly deleted comment ID ${id}`, comment);
  return comment;
}

module.exports = { createComment, updateCommentQuery, deletecommentQuery };

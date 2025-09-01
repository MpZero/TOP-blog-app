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

module.exports = { createComment };

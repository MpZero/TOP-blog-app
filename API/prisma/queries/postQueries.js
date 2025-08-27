const prisma = require("../prismaClient");

async function findPosts() {
  const post = await prisma.post.findMany();
  console.log(post);
  return post;
}
async function createPost(id, title, content) {
  const post = await prisma.post.create({
    data: {
      authorId: id,
      title: title,
      content: content,
    },
  });
  console.log(post);
  return post;
}

module.exports = { createPost, findPosts };

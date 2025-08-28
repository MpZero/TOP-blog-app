const prisma = require("../prismaClient");

async function findPost(id) {
  const post = await prisma.post.findUnique({
    where: {
      id: id,
    },
    include: {
      comments: true,
    },
  });
  console.log(post);
  return post;
}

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
async function deletePostQuery(id) {
  const post = await prisma.post.delete({
    where: {
      id: id,
    },
  });
  // console.log(post);
  return post;
}

module.exports = { createPost, findPost, findPosts, deletePostQuery };

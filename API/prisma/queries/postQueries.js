const prisma = require("../prismaClient");

async function findPost(id) {
  const post = await prisma.post.findUnique({
    where: {
      id: id,
    },

    include: {
      comments: {
        orderBy: {
          date: "asc",
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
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
  console.log(`createPost`, title, content);
  const post = await prisma.post.create({
    data: {
      authorId: id,
      title: title,
      content: content,
    },
  });
  console.log(`created post!`, post);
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

async function updatePostQuery(id, newPost) {
  const boolean = newPost.published === "true" ? true : false;
  const post = await prisma.post.update({
    where: { id: id },
    data: {
      title: newPost.title,
      content: newPost.content,
      published: {
        set: boolean,
      },
    },
  });
  // console.log(post);
  return post;
}

module.exports = {
  createPost,
  findPost,
  findPosts,
  deletePostQuery,
  updatePostQuery,
};

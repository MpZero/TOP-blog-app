const prisma = require("../prismaClient");

async function createUser(user) {
  // await prisma.user.deleteMany();

  const user1 = await prisma.user.create({
    data: {
      name: user.name,
      password: user.pw,
    },
  });
  console.log(user1);

  return user1;
}

async function getUser(username) {
  return prisma.user.findUnique({
    where: { name: username },
  });
}

module.exports = { createUser, getUser };

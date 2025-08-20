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

async function getUser(id) {
  const user = await prisma.user.findUnique({
    where: { id: id },
  });
  console.log(user);

  return user;
}

module.exports = { createUser, getUser };

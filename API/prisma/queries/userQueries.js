const prisma = require("../prismaClient");
const { genPassword } = require("../../src/utils/password/passwordUtils");
async function createUser(user) {
  // await prisma.user.deleteMany();

  const user1 = await prisma.user.create({
    data: {
      name: user.username,
      password: await genPassword(user.password),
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

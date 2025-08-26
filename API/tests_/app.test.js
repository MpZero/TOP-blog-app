const request = require("supertest");
const app = require("../src/app");

describe("GET /health", () => {
  it("simple health test", async () => {
    const res = await request(app)
      .get("/health")
      .expect("Content-Type", /json/)
      .expect(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.message).toBe("Hello world");
  });
});

// beforeAll(async () => {
//   await prisma.user.deleteMany({});
// });

// test("creates and fetches user", async () => {
//   const user = await prisma.user.create({
//     data: {
//       name: "test",
//       password: "test",
//     },
//   });
//   expect(user.name).toBe("test");
// });

import request from "supertest";
import app from "../index"; // not an error

describe("Health enpoint", () => {
  it("should return 200 and status ok", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

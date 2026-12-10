import request from "supertest";
import app from "../app.js";

let token = "";

beforeAll(async () => {
  const login = await request(app).post("/api/admin/login").send({
    username: "admin",
    password: "admin123",
  });
  token = login.body.token;
});

describe("Admission API", () => {
  test("GET /api/admissions - token ke saath sab admission lao", async () => {
    const res = await request(app)
      .get("/api/admissions")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /api/admissions - naya admission add karo", async () => {
    const res = await request(app).post("/api/admissions").send({
      studentName: "Test Student",
      guardianName: "Test Guardian",
      dob: "2015-01-01",
      gender: "Male",
      classFor: "Grade 5",
      prevSchool: "Test School",
      phone: "03001234567",
      email: "test@gmail.com",
      address: "Karachi",
      message: "Test message",
    });
    if (res.statusCode === 500) console.log("ADMISSION ERROR:", res.body);
    expect([200, 201]).toContain(res.statusCode);
  });

  test("GET /api/admissions - galat URL pe 404 aana chahiye", async () => {
    const res = await request(app)
      .get("/api/admission-wrong")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(404);
  });
});

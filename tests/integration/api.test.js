const os = require("os");
const path = require("path");
const fs = require("fs");
const request = require("supertest");
const { createApp } = require("../../src/app");

describe("Quality Inspection API", () => {
  let app;
  let tempDirectory;

  beforeEach(() => {
    tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "quality-inspection-"));
    app = createApp({ dbPath: path.join(tempDirectory, "test.db") });
  });

  afterEach(() => {
    app.locals.db.close();
    fs.rmSync(tempDirectory, { recursive: true, force: true });
  });

  test("health endpoint reports the service is healthy", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("creates an inspection and returns it in the records list", async () => {
    const created = await request(app).post("/api/inspections").send({
      productId: "LNT-200",
      inspectorName: "Kumar",
      result: "PASS",
      remarks: "Visual check completed"
    });

    expect(created.status).toBe(201);
    expect(created.body.productId).toBe("LNT-200");

    const list = await request(app).get("/api/inspections");
    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(1);
    expect(list.body[0].inspectorName).toBe("Kumar");
  });

  test("rejects an invalid inspection without saving it", async () => {
    const response = await request(app).post("/api/inspections").send({
      productId: "",
      inspectorName: "Kumar",
      result: "UNKNOWN"
    });

    expect(response.status).toBe(400);
    const list = await request(app).get("/api/inspections");
    expect(list.body).toHaveLength(0);
  });
});

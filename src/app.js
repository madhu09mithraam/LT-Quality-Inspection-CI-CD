
const express = require("express");
const path = require("path");
const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");
const { validateInspection } = require("./validation");

function createApp(options = {}) {
  const dbPath =
    options.dbPath ||
    process.env.DB_PATH ||
    path.join(__dirname, "..", "data", "quality-inspections.db");

  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);

  db.exec("PRAGMA journal_mode = WAL;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS inspections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id TEXT NOT NULL,
      inspector_name TEXT NOT NULL,
      result TEXT NOT NULL CHECK (result IN ('PASS', 'FAIL')),
      remarks TEXT NOT NULL DEFAULT '',
      inspected_at TEXT NOT NULL
    )
  `);

  const app = express();

  app.use(express.json());
  app.use(express.static(path.join(__dirname, "..", "public")));

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "quality-inspection-api"
    });
  });

  app.get("/api/inspections", (_req, res) => {
    const rows = db.prepare(`
      SELECT
        id,
        product_id AS productId,
        inspector_name AS inspectorName,
        result,
        remarks,
        inspected_at AS inspectedAt
      FROM inspections
      ORDER BY id DESC
    `).all();

    res.json(rows);
  });

  app.post("/api/inspections", (req, res) => {
    const validation = validateInspection(req.body || {});

    if (!validation.isValid) {
      return res.status(400).json({
        errors: validation.errors
      });
    }

    const {
      productId,
      inspectorName,
      result,
      remarks
    } = validation.data;

    const inspectedAt = new Date().toISOString();

    const insert = db.prepare(`
      INSERT INTO inspections (
        product_id,
        inspector_name,
        result,
        remarks,
        inspected_at
      )
      VALUES (?, ?, ?, ?, ?)
    `);

    const info = insert.run(
      productId,
      inspectorName,
      result,
      remarks,
      inspectedAt
    );

    return res.status(201).json({
      id: Number(info.lastInsertRowid),
      productId,
      inspectorName,
      result,
      remarks,
      inspectedAt
    });
  });

  app.locals.db = db;

  return app;
}

module.exports = { createApp };

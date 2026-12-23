const { createApp } = require("./src/app");

const PORT = process.env.PORT || 3000;
const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`Quality Inspection app is running at http://localhost:${PORT}`);
});

function shutdown() {
  app.locals.db.close();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

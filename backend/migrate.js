// migrate.js
const knexConfig = require("./knexfile"); // make sure this path is correct
const knex = require("knex")(knexConfig.development);

(async () => {
  try {
    console.log("🔹 Running migrations...");
    await knex.migrate.latest();
    console.log("✅ Migrations completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Migration failed:", err);
    process.exit(1);
  }
})();

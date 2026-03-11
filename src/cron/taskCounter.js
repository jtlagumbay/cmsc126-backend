// src/cron/taskCounter.js

const cron = require("node-cron");
const { pool } = require("../db");

// Runs every day at midnight (00:00)
const dailyTaskCounterJob = cron.schedule(
  "*/1 * * * *",
  async () => {
    try {
      console.log(
        `[CRON] Running daily finished task count - ${new Date().toISOString()}`,
      );

      const result = await pool.query(
        `SELECT COUNT(*) AS finished_count FROM todo WHERE is_completed = true AND is_deleted = false`,
      );

      const finishedCount = result.rows[0].finished_count;

      console.log(`[CRON] Finished tasks today: ${finishedCount}`);
    } catch (err) {
      console.error(`[CRON] Error running daily task count:`, err.message);
    }
  },
  {
    scheduled: true,
    timezone: "Asia/Manila", // Change to your timezone
  },
);

module.exports = { dailyTaskCounterJob };

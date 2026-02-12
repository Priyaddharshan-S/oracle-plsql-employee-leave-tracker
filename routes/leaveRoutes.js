const express = require("express");
const router = express.Router();
const connect = require("../db");


// Apply leave (calls stored procedure)
router.post("/apply", async (req, res) => {
  const conn = await connect();
  const { emp_id, from_date, to_date } = req.body;

  await conn.execute(
    `BEGIN apply_leave(:e,:f,:t); END;`,
    [emp_id, from_date, to_date],
    { autoCommit: true }
  );

  res.send("Leave Applied");
});


// View dashboard (join query)
router.get("/summary", async (req, res) => {
  const conn = await connect();

  const result = await conn.execute(`
    SELECT * FROM leave_summary
  `);

  res.json(result.rows);
});

module.exports = router;

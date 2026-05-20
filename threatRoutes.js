const express = require("express");
const router = express.Router();

const db = require("../config/db");

router.get("/threats", (req, res) => {

  const sql = "SELECT * FROM threat_logs";

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      res.status(500).send("Database Error");
    } else {
      res.json(result);
    }

  });
});
router.post("/add-threat", (req, res) => {

  const { ip_address, threat_type, severity, attack_time } = req.body;

  const sql =
    "INSERT INTO threat_logs (ip_address, threat_type, severity, attack_time) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [ip_address, threat_type, severity, attack_time],

    (err, result) => {

      if (err) {
        console.log(err);
        res.status(500).send("Insert Failed");
      } else {
        res.send("Threat Added Successfully");
      }

    }
  );
});

module.exports = router;
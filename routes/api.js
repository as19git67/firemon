const express = require('express');
const passport = require('passport');
const router = express.Router();
const _ = require('underscore');
const config = require('../config');
const exec = require('child_process').exec;

/* POST (add) transactions */
router.post('/alarm', passport.authenticate('bearer', {session: false}), function (req, res, next) {
  console.log("post alarm");
  let command = config.get('commandOnAlarm');
  if (command) {
    console.log("Alarm was triggered. Executing command: " + command);
    var script = exec(command, (error, stdout, stderr) => {
      console.log(`${stdout}`);
      console.log(`${stderr}`);
      if (error !== null) {
        let message = `exec error: ${error}`;
        console.log(message);
        //res.json({ok: false, error: error.message});
        res.status(500).send(message);
      } else {
        res.json({ok: true});
      }
    });
  } else {
    console.log("no command configured");
    res.json({ok: true});
  }
});

module.exports = router;

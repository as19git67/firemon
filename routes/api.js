const express = require('express');
const passport = require('passport');
const router = express.Router();
const _ = require('underscore');
const config = require('../config');
const exec = require('child_process').exec;

let timer;

router.post('/alarm', passport.authenticate('bearer', {session: false}), function (req, res, next) {
  console.log("post alarm");
  let command = config.get('commandOnAlarm');
  if (command) {
    console.log("Alarm was triggered. Executing command: " + command);
    let script = exec(command, (error, stdout, stderr) => {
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
    if (timer) {
      clearTimeout(timer);
      timer = undefined;
    }
    let oldIntervalTimer = req.app.get('intervalTimer');
    if (oldIntervalTimer) {
      console.log("clearing old interval timer");
      clearInterval(oldIntervalTimer);
    }

    let t = parseInt(config.get("screenTimeoutInMinutes"));
    if (t) {
      let command = config.get('commandOnInit');
      if (command) {
        t = 1000 * 60 * t;
        console.log("Wait " + t + " minutes until screen will be sent to sleep again.");
        timer = setTimeout(function () {
          console.log("Wait time over. Executing command: " + command);
          let script = exec(command, (error, stdout, stderr) => {
            console.log(`${stdout}`);
            console.log(`${stderr}`);
            if (error !== null) {
              let message = `exec error: ${error}`;
              console.log(message);
            }
            req.app.startInterval(60);  // now use interval timer again
          });
        }, t);
      } else {
        console.log("commandOnInit not configured")
      }
    }
  } else {
    console.log("no command configured");
    res.json({ok: true});
  }
});

module.exports = router;

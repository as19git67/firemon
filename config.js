const nconf = require('nconf');

nconf.argv().env().file({file: 'settings.json'});

nconf.defaults({
  "httpPort": 5001,
  "httpsPort": 5051,
  "bearerToken": 'xxx',
  "commandOnInit": "initScreensaver.sh",
  "commandOnAlarm": "stopScreensaver.sh",
  "screenTimeoutInMinutes": 180
});

module.exports = nconf;

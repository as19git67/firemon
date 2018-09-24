const nconf = require('nconf');

nconf.argv().env().file({file: 'settings.json'});

nconf.defaults({
  "httpPort": 3000,
  "httpsPort": 3001,
  "bearerToken": 'xxx',
  "commandOnInit": "initScreensaver.sh",
  "commandOnAlarm": "stopScreensaver.sh",
  "screenTimeoutInMinutes": 180
});

module.exports = nconf;

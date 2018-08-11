const nconf = require('nconf');

nconf.argv().env().file({file: 'settings.json'});

nconf.defaults({
  "httpPort": 3000,
  "httpsPort": 3001,
  "bearerToken": 'aghlkaheglkrh8kjag8:göah',
  "commandOnAlarm": "stopScreensaver.sh"
});

module.exports = nconf;

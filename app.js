var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const config = require('./config');
const exec = require('child_process').exec;

var apiRouter = require('./routes/api');
var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

const passport = require('passport');
const passportStrategies = require('./passport-strategies');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(passport.initialize());
// app.use(passport.session()); // persistent login sessions

app.use('/', indexRouter);
// app.use('/users', usersRouter);
app.use('/api', apiRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  //res.json({status: err.status || 500, message: err.message});
  res.status(err.status || 500).send(err.message);
});

app.startInterval = function(minutes) {
  // clear any existing interval timer
  let oldTimer = app.get('intervalTimer');
  if (oldTimer) {
    console.log("clearing old interval timer");
    clearInterval(oldTimer);
  }

  let command = config.get('commandOnInit');
  if (command) {
    console.log(`Starting timer with ${minutes} minutes interval to put monitor into sleep...`);
    app.set('intervalTimer', setInterval(function () {
      console.log("Wait time over. Executing command: " + command);
      let script = exec(command, (error, stdout, stderr) => {
        console.log(`${stdout}`);
        console.log(`${stderr}`);
        if (error !== null) {
          let message = `exec error: ${error}`;
          console.log(message);
        }
      });
    }, 60 * 1000 * minutes));
  } else {
    console.log("WARNING: not starting interval timer because commandOnInit is not configured")
  }
};

passportStrategies.init(passport);

module.exports = app;

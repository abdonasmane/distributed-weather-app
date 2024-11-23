var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
require('dotenv').config();
const cors = require('cors');

// Set up the db
const db = require('./models/db');


var indexRouter = require('./routes/index');
var usersRouter = require('./routes/usersRoutes');
var weatherRouter = require('./routes/weatherRoutes');

var app = express();
const corsOptions = {
  origin: process.env.FRONTEND_URL, // Adjust to your frontend's origin
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // Allowed methods
  allowedHeaders: ['Content-Type'], // Headers allowed in requests
  credentials: true, // Allow cookies or Authorization headers
};

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Allow the server to access and serve all the frontend sattic files
app.use(express.static(path.join(__dirname, '../../frontend/meteo-frontend')));
app.use(cors(corsOptions));
app.options('*', cors(corsOptions)); // Preflight requests

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/weather', weatherRouter);
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/meteo-frontend/index.html'));
});


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

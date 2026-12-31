const cookieParser = require("cookie-parser");
const express = require("express");
const helmet = require("helmet");
const logger = require("morgan");
const { RequestError, handleError } = require("./http");
const { loadUser } = require("./session");

const MIN_SECRET_LENGTH = 32;
const LARGEST_BODY = "10kb";
const LOG_FORMATS = { production: "tiny", development: "dev" };

function readCookieSecret() {
  const secret = process.env.COOKIE_SECRET ?? "";
  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(`COOKIE_SECRET needs at least ${MIN_SECRET_LENGTH} characters`);
  }
  return secret;
}

function createApp(database) {
  const app = express();
  const logFormat = LOG_FORMATS[process.env.NODE_ENV];
  app.locals.database = database;
  app.use(helmet());
  if (logFormat) app.use(logger(logFormat));
  app.use(express.json({ limit: LARGEST_BODY }));
  app.use(cookieParser(readCookieSecret()));
  app.use((request, response, next) => {
    response.set("Cache-Control", "no-store");
    next();
  });

  app.use("/rooms", require("./routes/rooms"));
  app.use("/users/session", loadUser, require("./routes/session"));
  app.use("/events", loadUser, require("./routes/events"));

  app.use((request, response, next) => next(new RequestError(404, "notFound")));
  app.use(handleError);
  return app;
}

module.exports = { createApp };

// The session is the id of the person in a signed cookie that scripts cannot read.
const { DAY } = require("./rules/office-time");
const { RequestError, catchErrors } = require("./http");

const SESSION_COOKIE = "cw_session";
// People who have signed in from this browser. The demo has no passwords: this way nobody can use
// the email of someone else, but everyone can leave and come back with their own.
const KNOWN_PEOPLE_COOKIE = "cw_known";
const SESSION_LENGTH = 7 * DAY;
const KNOWN_PEOPLE_LENGTH = 180 * DAY;
const MAX_KNOWN_PEOPLE = 20;
const COOKIE_OPTIONS = {
  httpOnly: true,
  signed: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  path: process.env.COOKIE_PATH || "/",
};

function readKnownPeople(request) {
  const cookie = request.signedCookies[KNOWN_PEOPLE_COOKIE] || "";
  return cookie.split(",").map(Number).filter(Boolean);
}

function rememberPerson(request, response, userId) {
  const otherPeople = readKnownPeople(request).filter((id) => id !== userId);
  const knownPeople = [userId, ...otherPeople].slice(0, MAX_KNOWN_PEOPLE);
  response.cookie(KNOWN_PEOPLE_COOKIE, knownPeople.join(","), {
    ...COOKIE_OPTIONS,
    maxAge: KNOWN_PEOPLE_LENGTH,
  });
}

function startSession(request, response, userId) {
  rememberPerson(request, response, userId);
  response.cookie(SESSION_COOKIE, String(userId), { ...COOKIE_OPTIONS, maxAge: SESSION_LENGTH });
}

function endSession(response) {
  response.clearCookie(SESSION_COOKIE, COOKIE_OPTIONS);
}

/** Leaves the person of the signed cookie in `request.user`, or null. */
const loadUser = catchErrors(async (request, response, next) => {
  const id = Number(request.signedCookies[SESSION_COOKIE]);
  const isValidId = Number.isInteger(id) && id > 0;
  request.user = isValidId ? await request.app.locals.database.user.findUnique({ where: { id } }) : null;
  next();
});

function requireUser(request, response, next) {
  next(request.user ? undefined : new RequestError(401, "signInNeeded"));
}

module.exports = { readKnownPeople, rememberPerson, startSession, endSession, loadUser, requireUser };

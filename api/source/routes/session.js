const express = require("express");
const { RequestError, catchErrors } = require("../http");
const { validateUser } = require("../rules/validation");
const { isSampleUser } = require("../sample-data");
const { endSession, readKnownPeople, rememberPerson, startSession } = require("../session");

const DUPLICATED_VALUE = "P2002"; // Prisma code.
const router = express.Router();

function toPublicUser(user) {
  return user && { id: user.id, name: user.name, email: user.email };
}

function createFieldError(status, fields) {
  return new RequestError(status, "checkForm", { fields });
}

async function saveUser(database, person, knownPeople) {
  const existingUser = await database.user.findUnique({ where: { email: person.email } });
  if (existingUser) {
    if (!knownPeople.includes(existingUser.id)) throw createFieldError(409, { email: "emailTaken" });
    return database.user.update({ where: { id: existingUser.id }, data: { name: person.name } });
  }
  try {
    return await database.user.create({ data: person });
  } catch (error) {
    // Two people may sign up with the same email at the same time.
    if (error.code === DUPLICATED_VALUE) throw createFieldError(409, { email: "emailTaken" });
    throw error;
  }
}

router.get("/", (request, response) => {
  if (request.user) rememberPerson(request, response, request.user.id);
  response.json({ user: toPublicUser(request.user) });
});

// Sign-in of a demo: it tells people apart, but asks for no password.
router.post(
  "/",
  catchErrors(async (request, response) => {
    const { data: person, errors } = validateUser(request.body);
    if (errors) throw createFieldError(400, errors);
    if (isSampleUser(person)) throw createFieldError(403, { email: "sampleEmail" });

    const user = await saveUser(request.app.locals.database, person, readKnownPeople(request));
    startSession(request, response, user.id);
    response.status(201).json({ user: toPublicUser(user) });
  }),
);

router.delete("/", (request, response) => {
  endSession(response);
  response.status(204).end();
});

module.exports = router;

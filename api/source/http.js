/** An answer other than success. The client translates `code` and the code of each field. */
class RequestError extends Error {
  constructor(status, code, { fields, details } = {}) {
    super(code);
    this.status = status;
    this.code = code;
    this.fields = fields;
    this.details = details;
  }
}

/** Express 4 does not catch the failures of asynchronous handlers. */
function catchErrors(handler) {
  return (request, response, next) => Promise.resolve(handler(request, response, next)).catch(next);
}

/** Internal failures are logged, but the browser is not told the details. */
function handleError(error, request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }
  if (error instanceof RequestError) {
    const { status, code, fields, details } = error;
    response.status(status).json({ code, fields, details });
    return;
  }
  const isRequestFault = error.status >= 400 && error.status < 500;
  if (!isRequestFault) console.error(error);
  response
    .status(isRequestFault ? error.status : 500)
    .json({ code: isRequestFault ? "invalidRequest" : "unexpected" });
}

module.exports = { RequestError, catchErrors, handleError };

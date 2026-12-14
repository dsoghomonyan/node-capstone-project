class HttpError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

exports.HttpError = HttpError;
exports.badRequest = (message) => new HttpError(400, message);
exports.notFound = (message) => new HttpError(404, message);

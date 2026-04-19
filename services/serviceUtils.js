const getNextId = (collection) => {
    if (!collection.length) {
        return 1;
    }

    return Math.max(...collection.map((item) => item.id)) + 1;
};

const buildServiceError = (statusCode, message, responseBody) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    error.responseBody = responseBody;
    return error;
};

module.exports = {
    getNextId,
    buildServiceError,
};

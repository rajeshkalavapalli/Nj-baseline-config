const { randomUUID } = require("crypto");

// Makes a new unique ID. Use it in the service when you create a row.
const generateUUID = () => {
    return randomUUID();
};

module.exports = { generateUUID };

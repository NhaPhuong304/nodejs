function validateName(name) {
    return name.trim().length >= 2;
}

function validateUsername(username) {
    const regex = /^[a-zA-Z0-9_]{4,20}$/;
    return regex.test(username);
}

function validatePassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    return regex.test(password);
}

module.exports = {
    validateName,
    validateUsername,
    validatePassword
};
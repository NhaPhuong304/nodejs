const crypto = require("crypto");
const { v4: uuidv4 } = require("uuid");

const { readUsers, saveUsers } = require("./storage");

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");

    const hash = crypto
        .pbkdf2Sync(password, salt, 100000, 64, "sha512")
        .toString("hex");

    return {
        salt,
        hash
    };
}

function checkPassword(password, salt, storedHash) {
    const hash = crypto
        .pbkdf2Sync(password, salt, 100000, 64, "sha512")
        .toString("hex");

    return hash === storedHash;
}

function usernameExists(username) {
    const users = readUsers();

    return users.some(user => user.username === username);
}

function registerUser(name, username, password) {
    const users = readUsers();

    if (usernameExists(username)) {
        return {
            success: false,
            message: "Tài khoản đã tồn tại!"
        };
    }

    const { salt, hash } = hashPassword(password);

    const newUser = {
        id: uuidv4(),
        name: name,
        username: username,
        password: hash,
        salt: salt
    };

    users.push(newUser);

    saveUsers(users);

    return {
        success: true,
        message: "Đăng ký thành công!"
    };
}

// Đăng nhập
function loginUser(username, password) {
    const users = readUsers();

    const user = users.find(
        user => user.username === username
    );

    if (!user) {
        return {
            success: false,
            message: "Tài khoản không tồn tại!"
        };
    }

    const isCorrect = checkPassword(
        password,
        user.salt,
        user.password
    );

    if (!isCorrect) {
        return {
            success: false,
            message: "Mật khẩu không đúng!"
        };
    }

    return {
        success: true,
        message: "Đăng nhập thành công!",
        user: user
    };
}

module.exports = {
    registerUser,
    loginUser,
    usernameExists
};
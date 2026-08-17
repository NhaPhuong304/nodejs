const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/users.json");

function readUsers() {
    const data = fs.readFileSync(filePath, "utf8");

    if (data.trim() === "") {
        return [];
    }

    return JSON.parse(data);
}

function saveUsers(users) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(users, null, 2),
        "utf8"
    );
}

module.exports = {
    readUsers,
    saveUsers
};
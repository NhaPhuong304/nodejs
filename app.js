const readline = require("readline");

const {
    validateName,
    validateUsername,
    validatePassword
} = require("./modules/validation");

const {
    registerUser,
    loginUser
} = require("./modules/userService");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(text) {
    return new Promise((resolve) => {
        rl.question(text, (answer) => {
            resolve(answer);
        });
    });
}
async function register() {
    console.log("\n===== ĐĂNG KÝ =====");

    const name = await question("Nhập họ tên: ");
    const username = await question("Nhập tài khoản: ");
    const password = await question("Nhập mật khẩu: ");

    if (!validateName(name)) {
        console.log("Họ tên phải có ít nhất 2 ký tự!");
        return;
    }
    if (!validateUsername(username)) {
        console.log(
            "Tài khoản phải từ 4-20 ký tự, chỉ gồm chữ, số và _!"
        );
        return;
    }

    if (!validatePassword(password)) {
        console.log(
            "Mật khẩu phải có ít nhất 8 ký tự, " +
            "bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!"
        );
        return;
    }

    const result = registerUser(
        name,
        username,
        password
    );

    console.log(result.message);
}

async function login() {
    console.log("\nĐĂNG NHẬP");

    const username = await question("Nhập tài khoản: ");
    const password = await question("Nhập mật khẩu: ");

    const result = loginUser(
        username,
        password
    );

    console.log(result.message);

    if (result.success) {
        console.log("Xin chào:", result.user.name);
        console.log("ID:", result.user.id);
    }
}

async function main() {
    console.log(`
1. Đăng ký
2. Đăng nhập
3. Thoát
`);

    const choice = await question("Chọn chức năng: ");

    switch (choice) {
        case "1":
            await register();
            break;

        case "2":
            await login();
            break;

        case "3":
            console.log("Tạm biệt!");
            rl.close();
            return;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }

    rl.close();
}

main();
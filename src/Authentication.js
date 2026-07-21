function checkLogin(inputPassword, storedPassword, userRole) {

    let result = "";

    if (inputPassword !== storedPassword) {
        result = "Mật khẩu sai!";
    } else if (userRole === "admin") {
        result = "Đăng nhập thành công! Chào mừng quản trị viên.";
    } else if (userRole === "editor") {
        result = "Đăng nhập thành công! Chào mừng biên tập viên.";
    } else {
        result = "Đăng nhập thành công! Chào mừng thành viên.";
    }

    document.getElementById("result").innerHTML = result;
}

checkLogin("123456", "123456", "admin");
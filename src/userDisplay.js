function showWelcome(user) {
    const name = user.name || "Khách";
    console.log(`Chào mừng ${name} ${user.isVip && "*"}`);
}
function showAdminButton(user) {
    user.isAdmin && console.log("Hiển thị nút Quản trị");
}
function showStatus(user) {
    const color = user.online ? "green" : "gray";
    console.log("Màu trạng thái:", color);
}
// Test
const user1 = {
    name: "Phương",
    isVip: true,
    isAdmin: true,
    online: true
};

showWelcome(user1);
showAdminButton(user1);
showStatus(user1);
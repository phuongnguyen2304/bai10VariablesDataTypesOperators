// hệ thống hiển thị thông tin người dùng
function getUserDashboard(user) {
    // nếu name ko tồn tại hoặc rỗng --> Guest
    const displayName = user.profile?.name || "Guest";
    // nếu avatar ko có --> dùng ảnh mặc định
    const avatarImg = user.profile?.avatar || "default-avatar.png";
    // toán tử 3 ngôi
    const adminPanel = user.isLoggedIn ? (user.role === "ADMIN" ? "--- OPEN ADMIN PANEL ---" : "No Access") : "Please Login";
    // toán tử 3 ngôi
    const statusColor = user.status === "active" ? "green" : "gray";
    console.log("------------------------------------------");
    console.log("Welcome,", displayName);
    console.log("Avatar", avatarImg);
    console.log("Status Color:", statusColor);
    console.log("Action:", adminPanel);
    console.log("------------------------------------------");

}
// dữ liệu kiểm thử
// trường hợp 1
const user1 = {
    isLoggedIn: true,
    role: "ADMIN",
    status: "active",
    profile: {
        name: "Hoàng",
        avatar: "my-pic.jpg"
    }
};
getUserDashboard(user1);

// trường hợp 2
const user2 = {
    isLoggedIn: true,
    role: "USER",
    status: "inactive"
};
getUserDashboard(user2);

// trường hợp 3
const user3 = {
    isLoggedIn: false,
    role: "USER",
    profile: {
        name: "",
        avatar: null
    }
};
getUserDashboard(user3);
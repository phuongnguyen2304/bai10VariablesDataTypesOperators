function checkDiscount(userRole, voucherCode, oderTotal) {
    const hasVoucher = voucherCode === true;
    return userRole === "ADMIN" ? "Admin: Giảm giá đặc biệt 50%" : userRole === "VIP" ? hasVoucher && oderTotal >= 500 ? "VIP: Giảm giá 30%" : hasVoucher ? "VIP: Đơn hàng chưa đủ 500k để giảm giá" : "VIP: Cần có mã Voucher hợp lệ" : oderTotal >= 1000 ? "Member: Đơn hàng lớn, giảm giá 10%" : "Khách hàng thường: Không có giảm giá";
}
// test cases
console.log("Case 1:", checkDiscount("ADMIN", true, 100));
// Admin: giảm giá đặc biệt 50%
console.log("Case 2:", checkDiscount("VIP", true, 600));
// VIP: giảm giá 30%
console.log("Case 3: ", checkDiscount("VIP", true, 400));
// đơn hàng chưa đủ 500k để giảm giá
console.log("Case 4: ", checkDiscount("VIP", 1, 600));
// ko hợp lệ
console.log("Case 5 : ", checkDiscount("VIP", 0, 600));
// ko hợp lệ
console.log("Case 6 : ", checkDiscount("VIP", " ", 600));
// ko hợp lệ
console.log("Case 7 : ", checkDiscount("VIP", null, 600));
// ko hợp lệ
console.log("Case 8 ", checkDiscount("VIP", undefined, 600));
// ko hợp lệ
console.log("Case 9 : ", checkDiscount("Member", true, 1200));
// member: đơn hàng lớn, giảm giá 10%
console.log("Case 10 : ", checkDiscount("Member", true, 300));
// khách hàng thường: ko có giảm giá
console.log("Case 11 : ", checkDiscount("VIP", false, 600));
// ko hợp lệ
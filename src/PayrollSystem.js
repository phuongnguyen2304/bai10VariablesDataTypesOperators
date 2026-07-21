// khai báo hằng số const
// thuế suất 10%
const taxRate = 0.1;
// hệ số lương tăng ca
const bonusRate = 1.5;
// khai báo biên let
// những giá trị có thể thay đổi
// lương cơ bản
let baseSalary = 5000;
// số giờ tăng ca
let overTimeHours = 10;
// tính tổng lương trước thuế
let overtimeSalary = overTimeHours * bonusRate;
// tính tổng lương trước thuế
let grossSalary = baseSalary;
// sử dụng toán tử +=
grossSalary += overtimeSalary;
// tính số tiền thuế
let taxAmount = grossSalary * taxRate;
// tính lương thực nhận
let finalSalary = grossSalary;
// SD toán tử -=
finalSalary -= taxAmount;
// làm tròn tới 2 chữ số thập phân
finalSalary = Number(finalSalary.toFixed(2));
// hiển thị KQ
console.log("BẢNG TÍNH LƯƠNG");
console.log("Lương cơ bản : ", baseSalary);
console.log("Số giờ tăng ca : ", overTimeHours);
console.log("Tiền tăng ca : ", overtimeSalary);
console.log("Tổng lương trước thuế : ", grossSalary);
console.log("Thuế phải nộp : ", taxAmount);
console.log("Lương thực nhận : ", finalSalary);

// Khai báo biến kiểu number
var num1 = 20;
var num2 = 5;
var num3;
// Thực hiện các phép toán số học
num3 = num1 + num2;
console.log("C\u1ED9ng: ".concat(num1, " + ").concat(num2, " = ").concat(num3));
num3 = num1 - num2;
console.log("Tr\u1EEB: ".concat(num1, " - ").concat(num2, " = ").concat(num3));
num3 = num1 * num2;
console.log("Nh\u00E2n: ".concat(num1, " * ").concat(num2, " = ").concat(num3));
num3 = num1 / num2;
console.log("Chia: ".concat(num1, " / ").concat(num2, " = ").concat(num3));
// Khai báo biến kiểu string và boolean
var num4 = "10";
var num5 = true;
// Thực hiện phép cộng giữa string và boolean
var result = num4 + num5;
console.log("K\u1EBFt qu\u1EA3 c\u1EE7a \"".concat(num4, "\" + ").concat(num5, " l\u00E0: ").concat(result));
// Giải thích:
// Khi cộng chuỗi ("10") với boolean (true), JavaScript/TypeScript sẽ ép kiểu tự động:
// - boolean true → chuỗi "true"
// - "10" + "true" → "10true"

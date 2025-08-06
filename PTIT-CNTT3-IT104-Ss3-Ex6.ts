// Khai báo biến kiểu number
let num1: number = 20;
let num2: number = 5;
let num3: number;

// Thực hiện các phép toán số học
num3 = num1 + num2;
console.log(`Cộng: ${num1} + ${num2} = ${num3}`);

num3 = num1 - num2;
console.log(`Trừ: ${num1} - ${num2} = ${num3}`);

num3 = num1 * num2;
console.log(`Nhân: ${num1} * ${num2} = ${num3}`);

num3 = num1 / num2;
console.log(`Chia: ${num1} / ${num2} = ${num3}`);

// Khai báo biến kiểu string và boolean
let num4: string = "10";
let num5: boolean = true;

// Thực hiện phép cộng giữa string và boolean
let result = num4 + num5;
console.log(`Kết quả của "${num4}" + ${num5} là: ${result}`);

// Giải thích:
// Khi cộng chuỗi ("10") với boolean (true), JavaScript/TypeScript sẽ ép kiểu tự động:
// - boolean true → chuỗi "true"
// - "10" + "true" → "10true"

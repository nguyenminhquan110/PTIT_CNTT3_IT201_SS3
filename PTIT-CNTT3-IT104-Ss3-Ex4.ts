// Khai báo hai biến với kiểu khác nhau
let strValue: string = "2";
let numValue: number = 2;

// So sánh bằng toán tử ==
console.log(strValue == numValue); // 👉 true

// So sánh bằng toán tử ===
console.log(strValue === numValue); // 👉 false

// Giải thích:
// - Toán tử == (so sánh lỏng) sẽ chuyển đổi kiểu ngầm (type coercion)
//   => "2" (string) được chuyển thành 2 (number), nên so sánh true
//
// - Toán tử === (so sánh chặt) không chuyển đổi kiểu
//   => "2" (string) khác kiểu với 2 (number), nên so sánh false

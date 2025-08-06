// Hàm kiểm tra và chuyển đổi kiểu dữ liệu về number
function toNumber(value: number | string): number | null {
  const num = typeof value === "number" ? value : Number(value);
  return isNaN(num) ? null : num;
}

// Hàm cộng
function add(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return "Input không hợp lệ!";
  }
  return numA + numB;
}

// Hàm trừ
function subtract(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return "Input không hợp lệ!";
  }
  return numA - numB;
}

// Hàm nhân
function multiply(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return "Input không hợp lệ!";
  }
  return numA * numB;
}

// Hàm chia
function divide(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return "Input không hợp lệ!";
  }
  if (numB === 0) {
    return "Không thể chia cho 0!";
  }
  return numA / numB;
}

// ✅ Kiểm tra các hàm:
console.log("Cộng:", add("10", 5));              // 15
console.log("Trừ:", subtract(20, "3"));          // 17
console.log("Nhân:", multiply("4", "2"));        // 8
console.log("Chia:", divide("20", "4"));         // 5
console.log("Chia (sai):", divide(10, "abc"));   // Input không hợp lệ!
console.log("Chia 0:", divide(10, 0));           // Không thể chia cho 0!

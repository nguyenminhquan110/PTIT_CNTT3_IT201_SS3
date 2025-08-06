// Khai báo chuỗi ban đầu
let input: string = "banana";

// Biến lưu trữ kết quả sau khi loại bỏ ký tự trùng
let output: string = "";

// Duyệt từng ký tự trong chuỗi
for (let i = 0; i < input.length; i++) {
  let char = input[i];

  // Nếu ký tự chưa xuất hiện trong output thì thêm vào
  if (!output.includes(char)) {
    output += char;
  }
}

// In kết quả ra màn hình
console.log(`Input: ${input}`);
console.log(`Output: ${output}`);

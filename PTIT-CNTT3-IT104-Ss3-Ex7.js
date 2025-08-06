// Khai báo chuỗi ban đầu
var input = "banana";
// Biến lưu trữ kết quả sau khi loại bỏ ký tự trùng
var output = "";
// Duyệt từng ký tự trong chuỗi
for (var i = 0; i < input.length; i++) {
    var char = input[i];
    // Nếu ký tự chưa xuất hiện trong output thì thêm vào
    if (!output.includes(char)) {
        output += char;
    }
}
// In kết quả ra màn hình
console.log("Input: ".concat(input));
console.log("Output: ".concat(output));

// Hàm viết hoa chữ cái đầu tiên của chuỗi
function capitalize(str) {
    if (str.length === 0)
        return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
// Khai báo và gán giá trị cho firstName và lastName
var firstName = "john";
var lastName = "doe";
// Xử lý viết hoa chữ cái đầu
firstName = capitalize(firstName);
lastName = capitalize(lastName);
// Ghép chuỗi lại với dấu cách ở giữa
var fullName = "".concat(firstName, " ").concat(lastName);
// In ra màn hình
console.log(fullName); // 👉 Kết quả: "John Doe"

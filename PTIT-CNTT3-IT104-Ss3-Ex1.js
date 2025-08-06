// Khai báo biến với kiểu dữ liệu tương ứng
var username = "Nguyen Van A";
var age = 20;
var job = "Sinh viên";
// Định nghĩa hàm nhận vào 3 tham số và in ra màn hình
function printInfo(name, age, job) {
    console.log("T\u00EAn: ".concat(name));
    console.log("Tu\u1ED5i: ".concat(age));
    console.log("Ngh\u1EC1 nghi\u1EC7p: ".concat(job));
}
// Gọi hàm với 3 biến đã khai báo
printInfo(username, age, job);

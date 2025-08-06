// Khai báo biến với kiểu dữ liệu tương ứng
let username: string = "Nguyen Van A";
let age: number = 20;
let job: string = "Sinh viên";

// Định nghĩa hàm nhận vào 3 tham số và in ra màn hình
function printInfo(name: string, age: number, job: string): void {
    console.log(`Tên: ${name}`);
    console.log(`Tuổi: ${age}`);
    console.log(`Nghề nghiệp: ${job}`);
}

// Gọi hàm với 3 biến đã khai báo
printInfo(username, age, job);
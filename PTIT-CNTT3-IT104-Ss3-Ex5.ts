// Hàm viết hoa chữ cái đầu tiên của chuỗi
function capitalize(str: string): string {
  if (str.length === 0) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Khai báo và gán giá trị cho firstName và lastName
let firstName: string = "john";
let lastName: string = "doe";

// Xử lý viết hoa chữ cái đầu
firstName = capitalize(firstName);
lastName = capitalize(lastName);

// Ghép chuỗi lại với dấu cách ở giữa
let fullName: string = `${firstName} ${lastName}`;

// In ra màn hình
console.log(fullName); // 👉 Kết quả: "John Doe"

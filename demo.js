// Cú pháp khai báo mảng
// Quy tắc đặt tên mảng: list+Tên_đối_tượng(listProduct, listUser)
// hoặc thêm hậu tố (s, es) (users, products, numbers, branches)
const numbers = [1, 2, 3, 4, 5, 6];
console.log("numbers: ", numbers);

// Cách lấy độ dài của mảng 
console.log("Độ dài của mảng: ", numbers.length);

// Cách truy xuất vào phần tử trong mảng 
console.log("Phần tử nằm ở vị trí số 2: ", numbers[2]);

// Duyệt mảng
let total = 0;
for(let i = 0; i < numbers.length; i ++ ) {
    console.log("numbers = ", numbers[i]);
    total += numbers[i];
}

console.log("total: ", total);

const str = "Hello Kitty"
// Chuyển đổi từ mảng thành chuỗi
const strCovertToArray = str.split(" ");
console.log("strCovertToArray: ", strCovertToArray);
console.log(
    "Tên trong chuỗi họ và tên: ",
    strCovertToArray[strCovertToArray.length - 1],
);

// Chuyển đổi từ chuỗi thành mảng
const paragraphes = ["Xin", "chào", "các", "bạn"];
const strCovertToString = paragraphes.join(" * "); 
console.log("strCovertToString: ", strCovertToString);

const fruits = ["Cam", "Xoài", "Bưởi", "Mận"];

// Các thao tác cơ bản vs mảng (CRUD)
// 1. C - Create (Thêm phần tử vào mảng)
// 1.1 Thêm phần tử vào cuối mảng
fruits.push("Cam", "Xoài", "Bưởi", "Mận");
//fruits.push("Đào");
// fruits.push("Dưa hấu");
console.log("Mảng fruit sau khi push: ", fruits);

// 1.2. Thêm phần tử vào đầu mảng
fruits.unshift("Cà chua");
console.log("Mảng fruit sau khi unshift: ", fruits);

// 1.3 Thêm phần tử vào vị trí bất kỳ
fruits.splice(1, 0, "Sầu riêng");
console.log("Mảng fruits sau khi thêm vào vị trí bất kì: ", fruits);

// 2. R - Read (Đọc or duyệt mảng)
for(let i = 0; i < fruits.length; i ++ ) {
    console.log("fruits: ", fruits);
}

// 3. U - Update (cập nhật phần tử trong mảng)
fruits[1] ="Mít thái";
console.log("Mảng fruits sau khi cập nhật: ", fruits);

// 4. D - Delete (Xoá phần tử trong mảng)
// 4.1 Xoá phần tử ở cuối mảng 
const elementDeletedEnd = fruits.pop();
console.log("Mảng fruits sau khi pop: ", fruits);
console.log("Phần tử vừa bị xoá ở cuối mảng: ", elementDeletedEnd);

// 4.2 Xoá phần tử ở đầu mảng
const elementDeletedStart = fruits.shift();
console.log("Mảng fruits sau khi shift: ", fruits);
console.log("Phần tử vừa bị xoá ở cuối mảng: ", elementDeletedStart);

// 4.3 Xoá phần tử ở 1 vị trí cụ thể
const resultDeletedPosition = fruits.splice(3, 1);
console.log("Mảng fruits sau khi bị xoá ở vị trí cụ thể: ", fruits);

// 5. Sắp xếp
fruits.sort();
console.log("Mảng fruits sau khi được sắp xếp: ", fruits);

// 6. Tìm kiếm
console.log("Vị trí của Mận trong bảng: ", fruits.indexOf("Mận"));

// Cho 2 mảng firstNumber và secondNumber, hãy nối 2 mảng lại với nhau để tạo 1 mảng mới
const firstNumber = [1, 2, 3];
const secondNumber = [4, 5, 6];
const newNumbers = firstNumber.concat(secondNumber);
console.log("Mảng sau khi nối: ", newNumbers);

// Cắt các phần tử trong mảng để trả về 1 mảng mới nhất bắt đầu từ vị trí 0 đến 5
const numbersdemos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const slicedNumbers = numbersdemos.slice(0, 5);
console.log("Mảng sau khi cắt: ", slicedNumbers);

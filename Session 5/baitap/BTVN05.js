let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let number;

while (true) {
  number = Number(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));
  if (number > 0) break;
  alert("Vui lòng nhập số nguyên dương!");
}

let numberId, numberName, numberCategory, numberQuantity;
for (let i = 0; i < number; i++) {
  while (true) {
    numberId = prompt(`Nhập mã sách thứ ${i + 1}:`).trim();
    if (numberId === "") {
      alert("Mã sách không được để trống!");
      continue;
    }
    let isDuplicate = false;
    for (let j = 0; j < booksId.length; j++) {
      if (booksId[j] === id) {
        isDuplicate = true;
        break;
      }
    }
    if (isDuplicate) {
      alert("Mã sách bị trùng!");
    } else {
      break;
    }
  }

  while (true) {
    numberName = prompt(`Nhập tên sách thứ ${i + 1}:`).trim();
    if (numberName !== "") break;
    alert("Tên sách không hợp lệ!");
  }

  while (true) {
    numberCategory = prompt(
      `Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`,
    ).trim();
    if (numberCategory !== "") break;
    alert("Thể loại không hợp lệ!");
  }

  while (true) {
    numberQuantity = Number(
      prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`),
    );
    if (Number.isInteger(numberQuantity) && quantity >= 0) break;
    alert("Số lượng phải là số nguyên ≥ 0!");
  }

  booksId.push(numberId);
  booksName.push(numberName);
  booksCategory.push(numberCategory);
  inventoryQuantity.push(numberQuantity);
}

let countIT = 0;

for (let i = 0; i < booksCategory.length; i++) {
  if (booksCategory[i].toLowerCase().includes("lập trình")) {
    countIT++;
  }
}

console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${countIT}`);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");

for (let i = 0; i < booksCategory.length; i++) {
  let cat = booksCategory[i].toLowerCase();

  if (cat.includes("javascript") && cat.includes("web")) {
    console.log(booksId[i]);
  }
}

let minIndex = 0;

for (let i = 1; i < inventoryQuantity.length; i++) {
  if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
    minIndex = i;
  }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
  `Mã sách: ${booksId[minIndex]}
  Tên sách: ${booksName[minIndex]}
  Tồn kho: ${inventoryQuantity[minIndex]}
  `,
);

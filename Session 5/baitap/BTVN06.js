let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];
let number;

while (true) {
  number = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));
  if (number > 0) break;
  alert("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < number; i++) {
  let cardId, name, books, days;

  while (true) {
    cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`).trim();
    if (cardId === "") {
      alert("Mã thẻ không được để trống!");
      continue;
    }

    let isDuplicate = false;
    for (let j = 0; j < readerCardIds.length; j++) {
      if (readerCardIds[j] === cardId) {
        isDuplicate = true;
        break;
      }
    }

    if (isDuplicate) {
      alert("Mã thẻ bị trùng!");
    } else {
      break;
    }
  }

  while (true) {
    name = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`).trim();
    if (name !== "") break;
    alert("Tên không hợp lệ!");
  }

  while (true) {
    books = prompt(
      `Nhập các mã sách đang mượn của bạn đọc thứ ${i + 1} (cách nhau bởi dấu phẩy):`,
    ).trim();
    if (books !== "") break;
    alert("Chuỗi mã sách không hợp lệ!");
  }

  while (true) {
    days = Number(prompt(`Nhập số ngày quá hạn của bạn đọc thứ ${i + 1}:`));
    if (Number.isInteger(days) && days >= 0) break;
    alert("Số ngày quá hạn phải ≥ 0!");
  }

  readerCardIds.push(cardId);
  readerNames.push(name);
  borrowedBookCodes.push(books);
  overdueDays.push(days);
}

let count10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 10) {
    count10++;
  }
}

let jsPytReaders = [];

let maxIndex = 0;

let count7 = 0;

console.log(`Danh sách bạn đọc quá hạn (${number} người):`);

for (let i = 0; i < readerCardIds.length; i++) {
  console.log(
    `${i + 1}. Mã thẻ: ${readerCardIds[i]} | Tên: ${readerNames[i]} | ` +
      `Sách đang mượn: ${borrowedBookCodes[i]} | Quá hạn: ${overdueDays[i]} ngày`,
  );

  let booksUpper = borrowedBookCodes[i].toUpperCase();
  if (booksUpper.includes("JS") && booksUpper.includes("PYT")) {
    jsPytReaders.push(readerCardIds[i]);
  }

  if (overdueDays[i] > overdueDays[maxIndex]) {
    maxIndex = i;
  }

  if (overdueDays[i] >= 7) {
    count7++;
  }
}

console.log("");
console.log("Tổng số bạn đọc quá hạn ≥ 10 ngày:", count10);

console.log("");
console.log(
  "Các bạn đọc đang mượn cả sách JS* và PYT*:",
  jsPytReaders.join(", "),
);

console.log("");
console.log(
  `Bạn đọc có số ngày quá hạn cao nhất: ${readerNames[maxIndex]} (${+overdueDays[maxIndex]}ngày) )`,
);

console.log("");

if (count7 === 0) {
  console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count7 >= 1 && count7 <= 4) {
  console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
  console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}

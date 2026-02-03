let number;
let booksId = [];
let booksName = [];
let bookStatus = [];

while (1) {
  number = Number(
    prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay? "),
  );
  if (Number.isInteger(number) && number > 0) {
    break;
  }
  console.log("Nhập lại giá trị");
}
let numberId, numberName, numberStatus;
for (let i = 0; i < number; i++) {
  while (1) {
    numberId = prompt("Nhập mã sách (không để trống)").trim();
    if (numberId != "") {
      break;
    }
    console.log("Giá trị không hợp lệ");
  }

  while (1) {
    numberName = prompt("Nhập tên sách (không để trống)").trim();
    if (numberName != "") {
      break;
    }
    console.log("Giá trị không hợp lệ");
  }

  while (1) {
    numberStatus = Number(prompt(`Nhập tình trạng ban đầu (chọn số 1 - 3)`));

    if (numberStatus === 1 || numberStatus === 2 || numberStatus === 3) {
      break;
    }
    console.log("Giá trị không hợp lệ");
  }

  if (numberStatus === 3) {
    console.log("");
  }

  booksId.push(numberId);
  booksName.push(numberName);
  bookStatus.push(numberStatus);
}

console.log("===== DANH SÁCH BAN ĐẦU =====");
for (let i = 0; i < booksId.length; i++) {
  console.log(
    "Mã:",
    booksId[i],
    "| Tên:",
    booksName[i],
    "| Tình trạng:",
    bookStatus[i],
  );
}

let menu;

do {
  menu = Number(
    prompt(
      `Bạn muốn làm gì?
            1. Sửa tình trạng sách
            2. Loại bỏ (xóa) sách
            0. Kết thúc và in báo cáo cuối`,
    ),
  );

  if (menu === 1) {
    let idEdit = prompt("Nhập mã sách cần sửa:").trim();
    let index = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === idEdit) {
        index = i;
        break;
      }
    }

    if (index === -1) {
      alert("Không tìm thấy sách!");
    } else {
      let newChoice, newStatus;

      do {
        newChoice = Number(
          prompt(
            `Chọn tình trạng mới:
              1: Hỏng nhẹ
              2: Hỏng nặng
              3: Cần sửa gấp
              4: Đã sửa xong
              5: Loại bỏ`
          ),
        );

        if (newChoice === 1) {
          newStatus = "Hỏng nhẹ";
        } else if (newChoice === 2) {
          newStatus = "Hỏng nặng";
        } else if (newChoice === 3) {
          newStatus = "Cần sửa gấp";
        } else if (newChoice === 4) {
          newStatus = "Đã sửa xong";
        } else if (newChoice === 5) {
          newStatus = "Loại bỏ";
        } else {
          alert("Lựa chọn không hợp lệ!");
          continue;
        }
        break;
      } while (true);

      bookStatus[index] = newStatus;
      alert("Đã cập nhật tình trạng!");
    }
  } else if (menu === 2) {
    let idDelete = prompt("Nhập mã sách cần xóa:").trim();
    let index = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === idDelete) {
        index = i;
        break;
      }
    }

    if (index === -1) {
      alert("Không tìm thấy sách!");
    } else {
      booksId.splice(index, 1);
      booksName.splice(index, 1);
      bookStatus.splice(index, 1);
      alert("Đã xóa sách!");
    }
  } else if (menu !== 0) {
    alert("Lựa chọn không hợp lệ!");
  }

  console.log("===== DANH SÁCH HIỆN TẠI =====");
  for (let i = 0; i < booksId.length; i++) {
    console.log(
      "Mã:",
      booksId[i],
      "| Tên:",
      booksName[i],
      "| Tình trạng:",
      bookStatus[i],
    );
  }
} while (menu !== 0);

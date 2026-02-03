let choose;
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

 
do{
choose=+prompt(`
    THƯ VIỆN KHOA HỌC
    1. xem danh sách 
    2. xem danh sách
    3.xem danh sách 
    4. sửa tên danh sách 
    5. sắp xếp sách theo tên 
    0. thoát
    
    `);
    switch (choose){
        case 0:
            console.log("thoát chương trình");
            break;
         case 1:
            console.log("xem danh sách");
            for (let i =0; i<books.length;i++){
                console.log(`sach thứ ${i+1}có tên là :${books[i]}`);
                
            }
            break;
         case 2:
            console.log("thêm sách");
            let newbooks=prompt("nhập tên sách mới");
            if (books.includes(newbooks)){
                console.log("sách đã tồn tại");
            }else{
             books.unshift(newbooks);
             alert("thêm sách thành công")
            }
            break;
         case 3:
            console.log("xem danh sách ");
            let bookName=prompt("nhập tên sách muốn mượn");
            let check_index=bookName.indexOf(bookName);
            if(check_index==-1){
                console.log("sách không tồn tại");   
            } else{
                console.log("đã cho mượn sách");
                books.splice(check_index,1)    
            }
            break;
         case 4:
            console.log("sửa tên danh sách ");
            let updateBooks= prompt("mời nhập tên sách cần sửa");
            let index= books.index
            break;
         case 5:
            console.log("sắp xếp sách theo tên ");
            break;
             
    }
}while(choose !=0);
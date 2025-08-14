//CÁC BƯỚC LÀM
//Bước 1:Tạo class Book
class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.author = author;
        this.title = title;
        this.year = year;
    }
}
//Bước 2:Tạo class Library và các phương thức
class Library {
    constructor() {
        this.books = []; //Tạo mảng chưas danh sách các quyển sách
    }
    //1.Thêm sách vào thư viện
    add(book) {
        this.books.push(book);
    }
    //2.Tìm sách theo id,nếu có trả về sách,nếu không trả về undifined
    getBookById(id) {
        return this.books.find(item => item.id === id);
    }
    //3.Xoá sách khỏi thư viện
    removeBook(id) {
        //Kiểm tra id có tồn tại không
        let index = this.books.findIndex(item => item.id === id);
        if (index != -1) {
            let confirmDelete = confirm(`Bạn có chắc chắn muốn xoá sách ${this.books[index].name} không`);
            if (confirmDelete) {
                this.books.splice(index, 1);
            }
        }
        else {
            console.log(`Không tìm thaays sách có id là: ${id}`);
        }
    }
    //4.UpdateBook
    updateBook(id, updatedBook) {
        let index = this.books.findIndex(item => item.id === id);
        if (index != -1) {
            this.books[index] = updatedBook;
        }
        else {
            console.log(`Không tìm thaays sách có id là: ${id}`);
        }
    }
    //5.listBook(): T[] - Lấy danh sách tất cả sacgs trong thư viện(for,forEach,..)
    //6.findBookByTitleOrAuthor(searchTerm: string):T[] -Tìm sách  theo tên hoặc tác giả
    findBookByTitleOrAuthor(searchTerm) {
        return this.books.filter(item => item.name.includes(searchTerm.toLowerCase())) || this.books.filter(item => item.author.includes(searchTerm.toLowerCase()));
    }
    //7.getTotalBooks():number: tổng số sách có trong thư viện
    getTotalBooks() {
        return this.books.length;
    }
    //8.Tìm sách theo năm xuất bản
    findBooksByYear(year) {
        return this.books.filter(item => item.year === year);
    }
}
//Bước 3:Viết các phương thức triển khai

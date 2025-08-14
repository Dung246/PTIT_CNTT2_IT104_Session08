//CÁC BƯỚC LÀM
//Bước 1:Tạo class Book
class Book{
    id:number;
    title:string;
    author:string;
    year:number;
    constructor(id:number,title:string,author:string,year:number){
        this.id=id;
        this.author=author;
        this.title=title;
        this.year=year
    }
}

//Bước 2:Tạo class Library và các phương thức
class Library<T extends{id:number,title:string,author:string,year:number}>{
    books: T[]=[];//Tạo mảng chưas danh sách các quyển sách

    //1.Thêm sách vào thư viện
    add(book:T):void{
        this.books.push(book);
    }

    //2.Tìm sách theo id,nếu có trả về sách,nếu không trả về undifined
    getBookById(id:number): T| undefined{
        return this.books.find(item =>item.id===id);
    }

    //3.Xoá sách khỏi thư viện
    removeBook(id: number):void{
        //Kiểm tra id có tồn tại không
        let index=this.books.findIndex(item =>item.id===id)
        if(index!=-1){
            let confirmDelete=confirm(`Bạn có chắc chắn muốn xoá sách ${this.books[index].name} không`)
            if(confirmDelete){
                this.books.splice(index,1);
            }
        }else{
            console.log(`Không tìm thaays sách có id là: ${id}`);
        }
    }

    //4.UpdateBook
    updateBook(id:number,updatedBook:T):void{
        let index=this.books.findIndex(item =>item.id===id)
        if(index!=-1){
            this.books[index]=updatedBook;
        }else{
            console.log(`Không tìm thaays sách có id là: ${id}`);
        }
    }

    //5.listBook(): T[] - Lấy danh sách tất cả sacgs trong thư viện(for,forEach,..)
    //6.findBookByTitleOrAuthor(searchTerm: string):T[] -Tìm sách  theo tên hoặc tác giả
    findBookByTitleOrAuthor(searchTerm:string):T[]{
        return this.books.filter(item=> item.name.includes(searchTerm.toLowerCase())) || this.books.filter(item=> item.author.includes(searchTerm.toLowerCase()));
    }

    //7.getTotalBooks():number: tổng số sách có trong thư viện
    getTotalBooks():number {
        return this.books.length;
    }

    //8.Tìm sách theo năm xuất bản
    findBooksByYear(year:number):T[]{
        return this.books.filter(item=>item.year===year);
    }
}

//Bước 3:Viết các phương thức triển khai


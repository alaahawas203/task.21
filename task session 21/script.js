class Library{
    constructor(books, officer, limit){
        this.books = books;
        this.officer = officer;
        this.limit = limit;
    }
    getBarrow(){
        return this.books;
    }
    getReturn(days){
        if(days<=this.limit){
            console.log("You do not have any fines");
            }
            else{console.warn("Please pay a fine of 100 pounds");
        }
    }
}
let myLibrary = new Library("books", "Alaa",14 );
console.log(myLibrary.getReturn(20));
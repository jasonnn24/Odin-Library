const theLibrary = [];

function Book(author, title, pages) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.pages = pages;
}

function addBookToLibrary(author, title, pages) {
    newBook = new Book(author, title, pages);
    theLibrary.push(newBook)
}

function displayAllBooks() {
    
    theLibrary.forEach(book)
}

addBookToLibrary('Brandon Sanderson', 'WayOfKings', 1000)
addBookToLibrary('Brandon Sanderson', 'WordsOfRadiance', 900)
console.log(theLibrary)
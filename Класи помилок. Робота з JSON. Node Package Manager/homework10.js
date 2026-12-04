// class Book
// {
//     name;
//     author;
//     year;
//     genre;

//     constructor(name, author, year, genre)
//     {
//         this.name = name;
//         this.author = author;
//         this.year = year;
//         this.genre = genre;
//     }
// }



// let bookMap = new Map();

// bookMap.set("978-0-101-102-102",new Book("Peter","Bryan",2004,"horror"))
// bookMap.set("978-13-101-102-102",new Book("What the hell are you doing?","Bryan",2005,"comedy"))
// bookMap.set("978-101-101-102-102",new Book("Books","Peter",2001,"thriller"))
// bookMap.set("978-294-101-102-102",new Book("What the-","Bryan",1998,"Sci-fi"))

// let bookArray = new Array;

// for (const item of bookMap) {
//     bookArray.push({ISBN: item[0], book: item[1]})
// }

// let JSONbookArray = JSON.stringify(bookArray);

// let JSONbookArrayfiltered = JSON.stringify(bookArray,(key,value) => {
//     if (key == "") {
//         return value.filter(e=>e.book.year > 2000);
//     }
//     return value;
// });

// let retrivedMap = new Map();
// let filteredRetrivedMap = new Map();

// let retrivedArray = JSON.parse(JSONbookArray);
// for (const item of retrivedArray) {
//     retrivedMap.set(item.ISBN,item.book)
// }
// retrivedArray =  JSON.parse(JSONbookArrayfiltered)
// for (const item of retrivedArray) {
//     filteredRetrivedMap.set(item.ISBN,item.book)
// }

// console.log(retrivedMap.get('978-294-101-102-102'))
// console.log(filteredRetrivedMap.get('978-294-101-102-102'))

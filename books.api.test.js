const axios = require('axios');

describe('GER tests', function () {
    test("Get all books", async () => {
        const response = await axios.get('https://demoqa.com/BookStore/v1/Books');
        expect(response.status).toBe(200);
        console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!" + response.data);
    })
    test("Get exact book", async () => {
        const response = await axios.get('https://demoqa.com/BookStore/v1/Book?ISBN=9781449337711');
        expect(response.status).toBe(200);
        const book = response.data;
        expect(book.isbn).toBe('9781449337711');
        expect(book.title).toBe('Designing Evolvable Web APIs with ASP.NET');
        console.log("????????????????????????????????" + response.data);
    })
    //9781449337711
});

describe('POST tests', function () {
   
});
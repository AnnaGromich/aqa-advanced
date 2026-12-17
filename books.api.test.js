require('dotenv').config({ quiet: true });
const axios = require('axios');

// Логін і пароль від акаунта на https://demoqa.com/profile
// беремо з файлу .env, щоб не комітити пароль у репозиторій
const USER_NAME = process.env.DEMOQA_USER;
const PASSWORD = process.env.DEMOQA_PASSWORD;

const ISBN = '9781449337711';
const BOOK_TITLE = 'Designing Evolvable Web APIs with ASP.NET';

// validateStatus: () => true — axios не кидає помилку на 4xx,
// тож ми самі перевіряємо статус у кожному тесті
const api = axios.create({
    baseURL: 'https://demoqa.com',
    validateStatus: () => true,
});

let token;
let userId;

describe('BookStore: add book to user profile', () => {

    beforeAll(async () => {
        if (!USER_NAME || !PASSWORD) {
            throw new Error('Додай DEMOQA_USER і DEMOQA_PASSWORD у файл .env');
        }

        // 1) Отримуємо токен
        const tokenResponse = await api.post('/Account/v1/GenerateToken', {
            userName: USER_NAME,
            password: PASSWORD,
        });
        token = tokenResponse.data.token;

        // 2) Логінимось, щоб дізнатися userId
        const loginResponse = await api.post('/Account/v1/Login', {
            userName: USER_NAME,
            password: PASSWORD,
        });
        userId = loginResponse.data.userId;

        // 3) Очищаємо колекцію, щоб тести можна було запускати повторно
        await api.delete('/BookStore/v1/Books', {
            params: { UserId: userId },
            headers: { Authorization: `Bearer ${token}` },
        });
    });

    test('POST /Account/v1/GenerateToken — returns token for valid user', async () => {
        const response = await api.post('/Account/v1/GenerateToken', {
            userName: USER_NAME,
            password: PASSWORD,
        });

        expect(response.status).toBe(200);
        expect(response.data.status).toBe('Success');
        expect(response.data.result).toBe('User authorized successfully.');
        expect(typeof response.data.token).toBe('string');
        token = response.data.token; 
    });

    test('POST /BookStore/v1/Books — adds book to user collection', async () => {
        const response = await api.post(
            '/BookStore/v1/Books',
            {
                userId: userId,
                collectionOfIsbns: [{ isbn: ISBN }],
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        expect(response.status).toBe(201);
        expect(response.data).toEqual({ books: [{ isbn: ISBN }] });
    });

    test('GET /Account/v1/User/{userId} — book is in the profile', async () => {
        const response = await api.get(`/Account/v1/User/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
        });

        expect(response.status).toBe(200);
        expect(response.data.username).toBe(USER_NAME);

        const book = response.data.books.find((b) => b.isbn === ISBN);
        expect(book).toBeDefined();
        expect(book.title).toBe(BOOK_TITLE);
    });

    test('POST /BookStore/v1/Books — same book again returns 400', async () => {
        const response = await api.post(
            '/BookStore/v1/Books',
            {
                userId: userId,
                collectionOfIsbns: [{ isbn: ISBN }],
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        expect(response.status).toBe(400);
        expect(response.data.code).toBe('1210');
        expect(response.data.message).toBe("ISBN already present in the User's Collection!");
    });

    test('POST /BookStore/v1/Books — without token returns 401', async () => {
        const response = await api.post('/BookStore/v1/Books', {
            userId: userId,
            collectionOfIsbns: [{ isbn: ISBN }],
        });

        expect(response.status).toBe(401);
        expect(response.data.code).toBe('1200');
        expect(response.data.message).toBe('User not authorized!');
    });

    // Колекцію в кінці НЕ видаляємо — щоб книжку було видно на https://demoqa.com/profile
});

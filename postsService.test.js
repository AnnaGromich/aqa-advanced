const axios = require('axios');
const { getPost, createPost } = require('./postsService');

jest.mock('axios', () => ({
    get: jest.fn(),
    post: jest.fn(),
}));

describe('Task 3: Mocking axios', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getPost', () => {

        test('success: returns post data', async () => {
            const fakePost = { userId: 1, id: 1, title: 'Mocked title', body: 'Mocked body' };
            axios.get.mockResolvedValue({ status: 200, data: fakePost });

            const result = await getPost(1);

            expect(result).toEqual(fakePost);
            expect(axios.get).toHaveBeenCalledTimes(1);
            expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts/1');
        });

        test('fail: 404 returns "not found" message', async () => {
            axios.get.mockRejectedValue({ response: { status: 404 } });

            await expect(getPost(999)).rejects.toThrow('Post 999 not found');
        });

        test('fail: network error returns "server unavailable" message', async () => {
            axios.get.mockRejectedValue(new Error('Network Error'));

            await expect(getPost(1)).rejects.toThrow('Server is unavailable');
        });
    });

    describe('createPost', () => {
        const newPost = { title: 'New post', body: 'Hello', userId: 1 };

        test('success: returns created post with id', async () => {
            axios.post.mockResolvedValue({ status: 201, data: { ...newPost, id: 101 } });

            const result = await createPost(newPost);

            expect(result).toEqual({ ...newPost, id: 101 });
            expect(axios.post).toHaveBeenCalledWith(
                'https://jsonplaceholder.typicode.com/posts',
                newPost
            );
        });

        test('fail: 400 returns "invalid data" message', async () => {
            axios.post.mockRejectedValue({ response: { status: 400 } });

            await expect(createPost({})).rejects.toThrow('Invalid post data');
        });

        test('fail: 500 returns "server unavailable" message', async () => {
            axios.post.mockRejectedValue({ response: { status: 500 } });

            await expect(createPost(newPost)).rejects.toThrow('Server is unavailable');
        });
    });
});
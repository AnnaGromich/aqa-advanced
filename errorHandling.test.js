const { getData } = require('./errorHandling');

describe('Task 1: Error handling', () => {

    test('correct URL returns data', async () => {
        const data = await getData('https://jsonplaceholder.typicode.com/posts/1');

        expect(data.id).toBe(1);
    });

    test('wrong endpoint returns 404 error message', async () => {
        await expect(
            getData('https://jsonplaceholder.typicode.com/wrong-endpoint')
        ).rejects.toThrow('Request failed with status 404');
    });

    test('non-existing domain returns "no response" error message', async () => {
        await expect(
            getData('https://this-domain-does-not-exist.invalid')
        ).rejects.toThrow('No response received: ENOTFOUND');
    });
});
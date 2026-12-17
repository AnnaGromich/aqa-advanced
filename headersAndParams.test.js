const { getWithHeadersAndParams } = require('./headersAndParams');

describe('Task 2: Request headers and params', () => {
    const params = { userId: 1, sort: 'desc' };
    const headers = {
        'X-Custom-Header': 'aqa-homework',
        'x-homework-id': '15.1',
    };

    let response;

    beforeAll(async () => {
        response = await getWithHeadersAndParams(params, headers);
    });

    test('request is successful', () => {
        expect(response.status).toBe(200);
    });

    test('headers are included in request config', () => {
        expect(response.config.headers['X-Custom-Header']).toBe('aqa-homework');
        expect(response.config.headers['x-homework-id']).toBe('15.1');
    });

    test('params are added to the request URL', () => {
        expect(response.config.params).toEqual(params);
        expect(response.request.path).toBe('/get?userId=1&sort=desc');
    });

    test('server received custom headers', () => {
        expect(response.data.headers['x-custom-header']).toBe('aqa-homework');
        expect(response.data.headers['x-homework-id']).toBe('15.1');
    });

    test('server received URL params', () => {
        expect(response.data.args).toEqual({ userId: '1', sort: 'desc' });
    });
});
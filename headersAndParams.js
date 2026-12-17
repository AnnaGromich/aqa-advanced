const axios = require('axios');

// Завдання 2: запит з кастомними хедерами і параметрами URL.
async function getWithHeadersAndParams(params, headers) {
    return axios.get('https://postman-echo.com/get', {
        params: params,
        headers: headers,
    });
}

module.exports = { getWithHeadersAndParams };
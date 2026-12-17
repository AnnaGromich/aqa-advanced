const axios = require('axios');

// Завдання 1: функція робить GET-запит і перетворює помилку axios на зрозуміле повідомлення
async function getData(url) {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(`Request failed with status ${error.response.status}`);
        }
        if (error.request) {
            throw new Error(`No response received: ${error.code}`);
        }
        throw new Error(`Request setup error: ${error.message}`);
    }
}

module.exports = { getData };
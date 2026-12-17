const axios = require('axios');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function getPost(id) {
    try {
        const response = await axios.get(`${BASE_URL}/posts/${id}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.status === 404) {
            throw new Error(`Post ${id} not found`);
        }
        throw new Error('Server is unavailable');
    }
}

async function createPost(post) {
    try {
        const response = await axios.post(`${BASE_URL}/posts`, post);
        return response.data;
    } catch (error) {
        if (error.response && error.response.status === 400) {
            throw new Error('Invalid post data');
        }
        throw new Error('Server is unavailable');
    }
}

module.exports = { getPost, createPost };

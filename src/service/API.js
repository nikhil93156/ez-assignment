import axios from 'axios';

const api = axios.create({
    // Base URL for the assignment API
    baseURL: 'https://vernanbackend.ezlab.in/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

/**
 * Submits the contact form data to the backend.
 * Uses the full path: https://vernanbackend.ezlab.in/api/contact-us/
 * @param {object} data - { name, email, phone, message }
 * @returns {Promise<object>} The response data from the server.
 */
export const submitContactForm = async (data) => {
    return api.post('/contact-us/', data);
};

export default api;
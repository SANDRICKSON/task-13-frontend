import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

/**
 * Extracts a readable error message from an Axios error object.
 * @param {unknown} error
 * @returns {string}
 */
function getErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    if (error.response) {
      return `სერვერის შეცდომა: HTTP ${error.response.status}`;
    }
    if (error.request) {
      return 'Backend სერვერთან დაკავშირება ვერ მოხერხდა. დარწმუნდით, რომ სერვერი გაშვებულია.';
    }
  }
  return error instanceof Error ? error.message : 'მონაცემების ჩატვირთვა ვერ მოხერხდა.';
}

/**
 * Fetch all users from Express + MongoDB Backend (/api/users)
 * @returns {Promise<Array>}
 */
export async function getUsers() {
  try {
    const response = await apiClient.get('/api/users');
    if (!Array.isArray(response.data)) {
      throw new Error('მიღებული მონაცემები არასწორი ფორმატისაა.');
    }
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

/**
 * Fetch a single user by ID from Express + MongoDB Backend (/api/users/:id)
 * @param {string} id
 * @returns {Promise<Object>}
 */
export async function getUserById(id) {
  try {
    const response = await apiClient.get(`/api/users/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

export default apiClient;

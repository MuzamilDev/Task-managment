import axios from 'axios';
// Base URL for your backend server
// Note: 3000
const API = axios.create({
    baseURL: 'http://localhost:3000/api/v1/tasks',
    headers: {
        'Content-Type': 'application/json',
    },
});

// 1. GET ALL TASKS
export const fetchTasks = async (params = {}) => {
    try {
        // Pass the params object (e.g., { search: 'term', status: 'Pending' })
        const response = await API.get('/', { params }); 
        return response.data.data; 
    } catch (error) {
        console.error("Error fetching tasks:", error.response?.data || error.message);
        throw error;
    }
};

// 2. CREATE A TASK
export const createTaskApi = async (taskData) => {
    try {
        const response = await API.post('/', taskData);
        return response.data.data; // created task
    } catch (error) {
        console.error("Error creating task:", error.response?.data || error.message);
        throw error;
    }
};

// 3. UPDATE A TASK
export const updateTaskApi = async (id, taskData) => {
    try {
        const response = await API.put(`/${id}`, taskData);
        return response.data.data; // Return the updated task
    } catch (error) {
        console.error(`Error updating task ${id}:`, error.response?.data || error.message);
        throw error;
    }
};
export const deleteTaskApi = async (id) => {
    try {
        await API.delete(`/${id}`);
        // No content (204) expected, so we return true for success
        return true; 
    } catch (error) {
        console.error(`Error deleting task ${id}:`, error.response?.data || error.message);
        throw error;
    }
};
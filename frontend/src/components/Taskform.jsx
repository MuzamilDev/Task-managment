import React, { useState } from 'react';
import { createTaskApi } from '../services/api';

const TaskForm = ({ loadTasks }) => {
    // State to hold form input values
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false); // State for loading indicator
    // --- The missing or incomplete function ---
    const handleSubmet = async (e) => {
        e.preventDefault();
        // Basic check for required field
        if (!title.trim()) {
            alert("Task title cannot be empty.");
            return;
        }
        setIsLoading(true);
        const newTask = {
            title: title.trim(),
            description: description.trim(),
            // Status defaults to 'Pending' on the backend, so we don't send it.
        };
        try {
            await createTaskApi(newTask); // POST API CALL
            // Success: clear form and refresh the main task list
            setTitle('');
            setDescription('');
            await loadTasks(); 
        } catch (error) {
            // Display API validation errors (e.g., if title length is too long)
            alert('Failed to create task: ' + (error.response?.data.error || error.message));
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h5 className="card-title">Create New Task</h5>
                <form onSubmit={handleSubmet}> 
                    <div className="mb-3">
                        <input
                            type="text"
                            placeholder="Task Title (Required)"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="form-control"
                            disabled={isLoading}
                        />
                    </div>
                    <div className="mb-3">
                        <textarea
                            placeholder="Description (Optional)"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-control"
                            disabled={isLoading}
                        ></textarea>
                    </div>
                    <button 
                        type="submit" 
                        className="btn btn-success"
                        disabled={isLoading || !title.trim()} // Disable if loading or title is empty
                    >
                        {isLoading ? 'Adding...' : 'Add Task'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TaskForm;
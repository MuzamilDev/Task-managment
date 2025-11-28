import React, { useState } from 'react';
import { deleteTaskApi, updateTaskApi } from '../services/api';

const TaskDetails = ({ task, loadTasks }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description || '');
    const [status, setStatus] = useState(task.status);
    const [dueDate, setDueDate] = useState(
        task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
    );
    const [isLoading, setIsLoading] = useState(false);

    const handleDelete = async () => {
        // handleDelete logic remains the same
        if (window.confirm(`Confirm to delete "${task.title}"?`)) {
            try {
                await deleteTaskApi(task._id);
                await loadTasks();
            } catch (error) {
                alert('Failed to delete task: ' + (error.response?.data.error || error.message));
            }
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const updatedTask = {
            title,
            description,
            status,
            dueDate: dueDate || null, // null if date is empty
        };

        try {
            await updateTaskApi(task._id, updatedTask); // API CALL
            setIsEditing(false); // Exit edit mode on success
            await loadTasks();
        } catch (error) {
            alert('Failed to update task: ' + (error.response?.data.error || error.message));
        } finally {
            setIsLoading(false);
        }
    };
    // DISPLAY MODE 
   if (!isEditing) {
        return (
            <div className="card shadow-sm mb-3"> 
                <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                        <h5 className="card-title">{task.title}</h5>
                        <p className={`badge ${task.status === 'Completed' ? 'bg-success' : 'bg-warning text-dark'}`}>
                            Status: {task.status}
                        </p>
                    </div>
                    <div className="btn-group">
                        <button 
                            onClick={() => setIsEditing(true)}
                            className="btn btn-primary btn-sm me-2" // Primary button
                        >
                            Edit
                        </button>
                        <button 
                            onClick={handleDelete} 
                            className="btn btn-danger btn-sm" // Danger button
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // EDIT MODE (FORM)
    return (
        <form onSubmit={handleUpdate} className="card p-3 mb-3 bg-light border-warning">
            <h5 className="mb-3">Editing: {task.title}</h5>
            <div className="row g-3">
                <div className="col-12"> 
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="form-control"
                        placeholder="Task Title"
                        disabled={isLoading}
                    />
                </div>
                <div className="col-12"> 
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="form-control"
                        placeholder="Description (Optional)"
                        rows="3" // visibility
                        disabled={isLoading}
                    ></textarea>
                </div>
                <div className="col-md-6"> 
                     <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="form-select"
                        disabled={isLoading}
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
                <div className="col-md-6"> 
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="form-control"
                        disabled={isLoading}
                    />
                </div>
                <div className="col-12 mt-4"> 
                    <button 
                        type="submit" 
                        className="btn btn-success me-2"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button 
                        type="button" 
                        onClick={() => setIsEditing(false)}
                        className="btn btn-secondary" 
                        disabled={isLoading}
                    >
                        Cancel
                    </button>
                </div>
                
            </div>
        </form>
    );
};

export default TaskDetails;
import React, { useState,useEffect } from 'react';
import useDebounce from '../hooks/UseDebounce';

const TaskFilter = ({ onFilterChange, currentFilters }) => {
    // Local state to track the search input immediately
    const [searchTerm, setSearchTerm] = useState(currentFilters.search || '');
    const debouncedSearchTerm = useDebounce(searchTerm, 500); // Debounce after 500ms
    const { status } = currentFilters;
    // Trigger the parent filter change ONLY when the debounced value changes
    useEffect(() => {
        if (debouncedSearchTerm !== currentFilters.search) {
             onFilterChange({ ...currentFilters, search: debouncedSearchTerm });
        }
    }, [debouncedSearchTerm]); 
    const handleSarchChange = (e) => {
        // Only update the local state immediately
        setSearchTerm(e.target.value);
    };
    const handleStetusChange = (e) => {
        // Status filter remains direct
        onFilterChange({ ...currentFilters, status: e.target.value });
    };
    return (
        <div className="card shadow-sm mb-4 p-3 bg-light">
            <h6 className="card-subtitle mb-2 text-muted">Filter & Search</h6>
            
            <div className="row g-3">
                <div className="col-md-8">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by title or description..."
                        value={searchTerm} // Use local state for immediate input
                        onChange={handleSarchChange}
                    />
                </div>
                <div className="col-md-4">
                    <select
                        className="form-select"
                        value={status || ''}
                        onChange={handleStetusChange}
                    >
                        <option value="">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default TaskFilter;
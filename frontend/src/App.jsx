import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskProgress from './components/TaskProgress';
import { fetchTasks } from './services/api'; 

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({search:'', status: ''});

    const loadTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            // Pass the filters object to the API call
            const data = await fetchTasks(filters); 
            setTasks(data);
        } catch (err) {
            setError('Failed to fetch tasks.');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    }

    useEffect(() => {
        loadTasks();
    }, [filters]);

    const calculateProgress = () => {
        if (tasks.length === 0) return 0;

        const completedCount = tasks.filter(task => task.status === 'Completed').length;
        // Calculation: (Completed Count / Total Tasks) * 100
        const percentage = Math.round((completedCount / tasks.length) * 100);
        return percentage;
    };
    const progressPercentage = calculateProgress();
    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">Task Management Dashboard</h1>
            <TaskProgress percentage={progressPercentage} totalTasks={tasks.length} />
            <TaskForm loadTasks={loadTasks} /> 
            
           
            <TaskFilter 
                onFilterChange={handleFilterChange} 
                currentFilters={filters} 
            />
            
            <h2 className="mt-5 mb-3">Current Tasks</h2>
            <TaskList tasks={tasks} loadTasks={loadTasks} />
        </div>
    );
}

export default App;
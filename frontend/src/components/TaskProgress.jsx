import React from 'react';
const TaskProgress = ({ percentage, totalTasks }) => {
    // Hide 
    if (totalTasks === 0) {
        return <p className="text-center text-muted">Start by adding your first task!</p>;
    }
    // color
    let progressBarClass = 'bg-primary';
    if (percentage === 100) {
        progressBarClass = 'bg-success';
    } else if (percentage >= 50) {
        progressBarClass = 'bg-info';
    }
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h5 className="card-title mb-3">Project Progress</h5>
                <p className="mb-1 text-muted">
                    {percentage}% Complete ({totalTasks} total tasks)
                </p>
                <div className="progress" style={{ height: '30px' }}>
                    <div 
                        className={`progress-bar ${progressBarClass}`} 
                        role="progressbar"
                        style={{ width: `${percentage}%` }}
                        aria-valuenow={percentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                    >
                        {percentage}%
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskProgress;
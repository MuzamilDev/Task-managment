import React from 'react';
import TaskDetails from './TaskDetails';

const TaskList = ({ tasks, loadTasks }) => {
    return (
        <div className="space-y-4">
            {tasks.map(task => (
                <TaskDetails key={task._id} task={task} loadTasks={loadTasks} />
            ))}
        </div>
    );
};

export default TaskList;
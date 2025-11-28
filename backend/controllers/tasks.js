const Task = require('../models/Task'); 
const { validationResult } = require('express-validator');
// @route   GET /api/v1/tasks
exports.getTasks = async (req, res, next) => {
    try {
        const { search, status } = req.query; // Extract query parameters
        let query = {};
        if (search) {
            // Use MongoDB $or operator
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }
        // 2. FILTER LOGIC: Check if a status is provided
        if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) {
            query.status = status;
        }
        // Execute the query based on constructed 'query' object
        // Tasks are sorted by newest first for better display
        const tasks = await Task.find(query).sort({ createdAt: -1 })
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (err) {
        // Ensure you are using 'next(err)' if you have an error handler middleware
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
// @desc    Get single task
exports.getTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: `Task not found with id of ${req.params.id}`
            });
        }
        res.status(200).json({
            success: true,
            data: task
        });
    } catch (err) {
        // Handle invalid MongoDB ID format errors
        if (err.name === 'CastError') {
            return res.status(400).json({ success: false, error: 'Invalid Task ID format' });
        }
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
// @desc    Create new task
exports.createTask = async (req, res, next) => {
    // validation errors 
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            error: errors.array().map(err => err.msg).join(', ') 
        });
    }
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            data: task
        });
    } catch (err) {
        // remove Mongoose Validation as express-validator will catch most of them.
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
// @desc    Update task
exports.updateTask = async (req, res, next) => {
    // Check for validation errors from express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            error: errors.array().map(err => err.msg).join(', ') 
        });
    }

    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true, // Return the updated document
            runValidators: true
        });
        if (!task) {
            return res.status(404).json({
                success: false,
                error: `Task not found with id of ${req.params.id}`
            });
        }
        res.status(200).json({
            success: true,
            data: task
        });

    } catch (err) {
        // Handle invalid ID format
        if (err.name === 'CastError') {
            return res.status(400).json({ success: false, error: 'Invalid Task ID format' });
        }
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: `Task not found with id of ${req.params.id}`
            });
        }
        // 204 No Content is standard for successful deletion
        res.status(204).json({
            success: true,
            data: {}
        });
    } catch (err) {
        if (err.name === 'CastError') {
            return res.status(400).json({ success: false, error: 'Invalid Task ID format' });
        }
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
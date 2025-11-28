const express = require('express');
const { check } = require('express-validator');
const {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/tasks');

const router = express.Router();

//Validation for Creating a new Task (POST) ---
const createValidation = [
    check('title', 'Title is required and must be a string').notEmpty().isString().isLength({ max: 100 }),
    check('status').optional().isIn(['Pending', 'In Progress', 'Completed']).withMessage('Status must be Pending, In Progress, or Completed'),
    check('description').optional().isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
    check('dueDate').optional().isISO8601().toDate().withMessage('Due Date must be a valid date format (YYYY-MM-DD)')
];

// Validation for Updating an existing Task (PUT) ---
const updateValidation = [
    check('title', 'Title must be a string').optional({ checkFalsy: true }).isString().isLength({ max: 100 }),
    check('status').optional({ checkFalsy: true }).isIn(['Pending', 'In Progress', 'Completed']).withMessage('Status must be Pending, In Progress, or Completed'),
    check('description').optional({ checkFalsy: true }).isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
    check('dueDate').optional({ checkFalsy: true }).isISO8601().toDate().withMessage('Due Date must be a valid date format (YYYY-MM-DD)')
];
// Routes for getting all tasks (GET) and creating a new one (POST)
router
    .route('/')
    .get(getTasks)
    .post(createValidation, createTask); // Use createValidation here

// Routes for specific tasks by ID (GET, PUT, DELETE)
router
    .route('/:id')
    .get(getTask)
    .put(updateValidation, updateTask)
    .delete(deleteTask);

module.exports = router;
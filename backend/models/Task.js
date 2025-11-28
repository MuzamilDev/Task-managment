const mongoose = require('mongoose');
// Define the schema based on your requirements
const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'], // Custom required message
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    status: {
        type: String,
        required: true,
        enum: ['Pending', 'In Progress', 'Completed'],
        default: 'Pending' // Set a default value
    },
    dueDate: {
        type: Date,
        default: null // Can be null if not specified
    }
}, {
    // Adds `createdAt` and `updatedAt` timestamps automatically
    timestamps: true 
});
module.exports = mongoose.model('Task', TaskSchema);
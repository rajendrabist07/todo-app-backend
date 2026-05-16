import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    taskname: {
        type: String,
        required: [true, 'Task name is required'],
        trim: true,
        maxlength: [100, 'Task name cannot exceed 100 characters'],
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    completed: {
        type: Boolean,
        default: false,
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, { timestamps: true });

// Index for faster queries
taskSchema.index({ user_id: 1, createdAt: -1 });

export default mongoose.model('Task', taskSchema);
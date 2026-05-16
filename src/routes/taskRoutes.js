import express from 'express';
import {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    toggleTask,
} from '../controllers/taskController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All task routes require authentication

router.route('/')
    .post(createTask)
    .get(getTasks);

router.route('/:id')
    .put(updateTask)
    .delete(deleteTask);

router.patch('/:id/toggle', toggleTask);

export default router;
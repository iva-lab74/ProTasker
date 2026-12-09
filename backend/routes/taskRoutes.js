import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/taskController.js';


const router = express.Router({ mergeParams: true });

//everything requires login
router.use(protect);

//post
router.route('/')
    .get(getTasks)
    .post(createTask);


//need id
router.route('/:taskId')
    .put(updateTask)
    .delete(deleteTask);

//export
export default router;
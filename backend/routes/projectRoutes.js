import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import taskRoutes from './taskRoutes.js';


//all five handlers are needed
import {
    getProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject,
} from '../controllers/projectController.js';

const router = express.Router();
router.use(protect);


router.use('/:projectId/tasks', taskRoutes);
router.route('/')
    .get(getProjects)
    .post(createProject);


//by id
router.route('/:id')
    .get(getProject)
    .put(updateProject)
    .delete(deleteProject);

export default router;
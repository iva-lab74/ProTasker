import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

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


router.route('/')
    .get(getProjects)
    .post(createProject);

//by id
router.route('/:id')
    .get(getProject)
    .put(updateProject)
    .delete(deleteProject);

export default router;
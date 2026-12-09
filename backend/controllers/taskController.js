import Task from '../models/Task.js';
import Project from '../models/Project.js';

//our helpers
const ownsProject = async (projectId, userId) => {

    return Project.findOne({ _id: projectId, owner: userId });

};

//retrieve
export const getTasks = async (req, res) => {
    const project = await ownsProject(req.params.projectId, req.user._id);

    if (!project) {
        return res.status(404).json({ message: 'Project not found!' });
    }

    const tasks = await Task.find({ project: project._id });

    res.json(tasks);
};


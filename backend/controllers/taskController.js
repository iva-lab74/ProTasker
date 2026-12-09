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

//adds a task in the queue

export const createTask = async (req, res) => {

    const project = await ownsProject(req.params.projectId, req.user._id);

    //our gate
    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    //available fields
    const { title, description, status } = req.body;

    //title required
    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    const task = await Task.create({
        title,
        description,
        status,
        project: project._id,
        owner: req.user._id,
    });

    res.status(201).json(task);
};

//edit a task 
export const updateTask = async (req, res) => {

    const project = await ownsProject(req.params.projectId, req.user._id);

    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    const task = await Task.findOne({ _id: req.params.taskId, project: project._id });

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.status = req.body.status ?? task.status;

    const updated = await task.save();

    res.json(updated);
};

//deletion 
export const deleteTask = async (req, res) => {

    //ownership check
    const project = await ownsProject(req.params.projectId, req.user._id);
    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    //find and delete!
    const task = await Task.findOneAndDelete({ _id: req.params.taskId, project: project._id });


    //404
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    //confirmation
    res.json({ message: 'Task deleted' });
};
import Project from '../models/Project.js';

//has to be logged in to retrieve 
export const getProjects = async (req, res) => {
    const projects = await Project.find({ owner: req.user._id });
    res.json(projects);
};

//get a single project as owner
export const getProject = async (req, res) => {
    //strict conditions
    const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });

    //not shown
    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    //sends the project
    res.json(project);
};

//creating a project 
export const createProject = async (req, res) => {

    //main aspects of the project
    const { name, description } = req.body;

    if (!name) {
        return res.status(400).json({ message: 'Name is required' });
    }

    //owner is set by the token
    const project = await Project.create({
        name,
        description,
        owner: req.user._id,
    });

    res.status(201).json(project);
};

//editing a existing project 
export const updateProject = async (req, res) => {
    //ownership check
    const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });
    //404 if not found
    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    project.name = req.body.name ?? project.name;

    //save the updates 
    const updated = await project.save();

    res.json(updated);

};

//deleting
export const deleteProject = async (req, res) => {

    //delete if owner is the owner 
    const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    res.json({ message: 'Project deleted!' });
};

import Project from '../models/Project.js';

//has to be logged in to retrieve 
export const getProjects = async (req, res) => {
    const projects = await Project.find({ owner: req.user._id });
    res.json(projects);
};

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


import Project from '../models/Project.js';

//has to be logged in to retrieve 
export const getProjects = async (req, res) => {
    const projects = await Project.find({ owner: req.user._id });
    res.json(projects);
};



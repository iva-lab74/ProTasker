import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

//api
const API = 'http://localhost:5000/api/projects';

export default function ProjectDetail() {
    //needed proj id
    const { id } = useParams();

    //token and guard
    const { user } = useAuth();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    //fields for tasks
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {

        if (!user) {
            navigate('/login');
            return;
        }

        //header
        const headers = { Authorization: `Bearer ${user.token}` };

        //quicker load function
        const load = async () => {
            try {
                const [projRes, tasksRes] = await Promise.all([
                    axios.get(`${API}/${id}`, { headers }),
                    axios.get(`${API}/${id}/tasks`, { headers }),
                ]);

                setProject(projRes.data);
                setTasks(tasksRes.data);

            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load project');
            } finally {
                setLoading(false);
            }
        };

        //re-run
        load();
    }, [id, user, navigate]);

    //no reloading 
    const handleAddTask = async (e) => {

        e.preventDefault();

        try {
            const res = await axios.post(
                `${API}/${id}/tasks`,
                { title, description },
                { headers: { Authorization: `Bearer ${user.token}` } }
            );

            //append new task
            setTasks([...tasks, res.data]);
            setTitle('');
            setDescription('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add task');
        }
    };

    const handleStatusChange = async (taskId, newStatus) => {

        try {
            const res = await axios.put(
                `${API}/${id}/tasks/${taskId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${user.token}` } }
            );

            setTasks(tasks.map((t) => (t._id === taskId ? res.data : t)));

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update task');
        }
    };

    //deletion
    const handleDeleteTask = async (taskId) => {

        try {
            await axios.delete(`${API}/${id}/tasks/${taskId}`, {
                headers: { Authorization: `Bearer ${user.token}` },
            });

            setTasks(tasks.filter((t) => t._id !== taskId));
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete task');
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div style={{ maxWidth: 700, margin: '2rem auto' }}>
            <h2>{project.name}</h2>
            <p>{project.description}</p>

            <h3>Tasks</h3>

            {tasks.length === 0 && <p>No tasks yet.</p>}

            <form onSubmit={handleAddTask} style={{ marginBottom: '1rem' }}>
                <input
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <input
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button type="submit">Add Task</button>
            </form>

            <ul>
                {tasks.map((t) => (
                    <li key={t._id} style={{ marginBottom: '0.5rem' }}>
                        <strong>{t.title}</strong> —{' '}
                        <select
                            value={t.status}
                            onChange={(e) => handleStatusChange(t._id, e.target.value)}
                        >
                            <option>To Do</option>
                            <option>In Progress</option>
                            <option>Done</option>
                        </select>
                        <button onClick={() => handleDeleteTask(t._id)} style={{ marginLeft: '0.5rem' }}>
                            Delete
                        </button>
                    </li>
                ))}

            </ul>
        </div>
    );
}
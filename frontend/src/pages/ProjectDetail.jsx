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

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div style={{ maxWidth: 700, margin: '2rem auto' }}>
            <h2>{project.name}</h2>
            <p>{project.description}</p>

            <h3>Tasks</h3>

            {tasks.length === 0 && <p>No tasks yet.</p>}

            <ul>
                {tasks.map((t) => (
                    <li key={t._id}>
                        <strong>{t.title}</strong> — {t.status}
                    </li>
                ))}
            </ul>
        </div>
    );
}
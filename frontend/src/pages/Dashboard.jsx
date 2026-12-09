import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
//api call
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { projectsAPI as API } from '../api/config.js';



//dashboard component
export default function Dashboard() {
    //user w/ helper
    const { user } = useAuth();
    const navigate = useNavigate();

    //our states
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    //fetch when page starts
    useEffect(() => {

        //guard
        if (!user) {
            navigate('/login');
            return;
        }

        //our fetch
        const fetchProjects = async () => {
            try {
                const res = await axios.get(API, {
                    headers: { Authorization: `Bearer ${user.token}` },
                });
                setProjects(res.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load projects');
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, [user, navigate]);

    const handleCreate = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(API, { name, description }, {
                headers: { Authorization: `Bearer ${user.token}` },
            });

            //add without refetching
            setProjects([...projects, res.data]);
            setName('');
            setDescription('');

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create project');
        }
    };

    //loading message
    if (loading) return <p>Loading...</p>;

    return (
        <div style={{ maxWidth: 700, margin: '2rem auto' }}>
            <h2>Your Projects</h2>

            <form onSubmit={handleCreate} style={{ marginBottom: '1rem' }}>
                <input
                    placeholder="Project name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button type="submit">Add Project</button>
            </form>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {projects.length === 0 && <p>No projects yet.</p>}

            <ul>
                {projects.map((p) => (
                    <li key={p._id}>
                        <Link to={`/projects/${p._id}`}>{p.name}</Link> — {p.description}
                    </li>
                ))}
            </ul>
        </div>
    );

}

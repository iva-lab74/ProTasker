import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
//api call
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

const API = 'http://localhost:5000/api/projects';

//dashboard component
export default function Dashboard() {
    //user w/ helper
    const { user } = useAuth();
    const navigate = useNavigate();

    //our states
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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

    //loading message
    if (loading) return <p>Loading...</p>;

    return (
        <div style={{ maxWidth: 700, margin: '2rem auto' }}>
            <h2>Your Projects</h2>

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

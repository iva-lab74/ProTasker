import { createContext, useContext, useState, useEffect } from 'react';

//api calls
import axios from 'axios';

//container
const AuthContext = createContext();

//my api 
const API = 'http://localhost:5000/api/auth';

//complete auth logic
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    useEffect(() => {
        //save it to local storage 
        const saved = localStorage.getItem('user');
        if (saved) setUser(JSON.parse(saved));
        //run it 
    }, []);

    const saveUser = (data) => {
        localStorage.setItem('user', JSON.stringify(data));

        setUser(data);
    };

    const login = async (email, password) => {
        const res = await axios.post(`${API}/login`, { email, password });

        //saves return
        saveUser(res.data);
    };

    const register = async (name, email, password) => {
        const res = await axios.post(`${API}/register`, { name, email, password });

        saveUser(res.data);
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );

}

export function useAuth() {
    return useContext(AuthContext);
}
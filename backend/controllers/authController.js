import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

export const register = async (req, res) => {
    const { name, email, password } = req.body;

    //validation
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields required' });
    }

    const exists = await User.findOne({ email });

    //no duplicates
    if (exists) {
        return res.status(409).json({ message: 'Email already in use' });
    }
    //creates user while hashed
    const user = await User.create({ name, email, password });

    const token = signToken(user._id);

    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: signToken(user._id),
    });

};

//login handler
export const login = async (req, res) => {
    //just email/passwrd needed
    const { email, password } = req.body;

    //search for user by email
    const user = await User.findOne({ email });

    //same response for invalid credentials
    if (!user || !(await user.matchPassword(password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }


    const token = signToken(user._id);

    
    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: signToken(user._id),
    });
};


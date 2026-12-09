import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

//user
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    },
}, { timestamps: true });

//hashing hook
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);

});

//helper
userSchema.methods.matchPassword = async function (entered) {
    return bcrypt.compare(entered, this.password);
};

//export to be used
export default mongoose.model('User', userSchema);

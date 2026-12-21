
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

const generateToken = (user) => {
    return jwt.sign(
        {
            userId: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );
};

const registerUser = async (userData) => {
    const { name, email, password } = userData;

    const existingUser = await User.findOne({
        email: email.toLowerCase().trim()
    });

    if (existingUser) {
        throw new Error("Email is already registered.");
    }

    const user = await User.create({
        name,
        email,
        password,
        role: "customer"
    });

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token: generateToken(user)
    };
};

const loginUser = async (email, password) => {
    const user = await User.findOne({
        email: email.toLowerCase().trim()
    }).select("+password");

    if (!user) {
        throw new Error("Invalid email or password.");
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
        throw new Error("Invalid email or password.");
    }

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token: generateToken(user)
    };
};

module.exports = {
    registerUser,
    loginUser
};

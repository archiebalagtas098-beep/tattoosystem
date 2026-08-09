/**
 * Create an admin, artist or client account directly in MongoDB.
 *
 * Usage:
 *   node scripts/createUser.js --role admin --fullname "Totats Owner" \
 *        --username admin --email admin@totats.com --password secret123
 */
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import connectDB from "../config/database.js";
import User from "../models/User.js";

const args = process.argv.slice(2);

const getArg = (name) => {
    const index = args.indexOf(`--${name}`);
    return index === -1 ? null : args[index + 1];
};

const fullname = getArg("fullname");
const username = getArg("username");
const email = getArg("email");
const password = getArg("password");
const role = getArg("role") || "client";

if (!fullname || !username || !email || !password) {
    console.error(
        'Usage: node scripts/createUser.js --role admin --fullname "Name" --username user --email mail@example.com --password secret'
    );
    process.exit(1);
}

await connectDB();

const existing = await User.findOne({ $or: [{ username }, { email }] });

if (existing) {
    console.error("A user with that username or email already exists.");
    await mongoose.disconnect();
    process.exit(1);
}

await User.create({
    fullname,
    username,
    email,
    password: await bcrypt.hash(password, 12),
    role
});

console.log(`Created ${role}: ${username}`);

await mongoose.disconnect();

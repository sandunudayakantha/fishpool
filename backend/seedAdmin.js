const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeding');

        const adminEmail = 'admin@fishpool.com';
        const userExists = await User.findOne({ email: adminEmail });

        if (userExists) {
            console.log('Admin user already exists');
            // Update to ensure role is superadmin just in case
            userExists.role = 'superadmin';
            await userExists.save();
            console.log('Existing user updated to superadmin');
        } else {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            await User.create({
                name: 'Super Admin',
                email: adminEmail,
                password: hashedPassword,
                role: 'superadmin',
                currentMode: 'buyer'
            });
            console.log('Admin user created successfully');
        }

        console.log('-----------------------------------');
        console.log('Email: admin@fishpool.com');
        console.log('Password: admin123');
        console.log('-----------------------------------');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedAdmin();

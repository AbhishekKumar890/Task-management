// Seed script to create initial admin user
import { User, Stage } from './src/models/index.js';
import { connectDB } from './src/config/db.js'
import { config } from 'dotenv'

config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Check if admin exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('Admin user already exists:', existingAdmin.email);
    } else {
      // Create admin user
      const admin = new User({
        email: 'admin@taskmanager.com',
        password: 'admin123',
        role: 'admin'
      });
      await admin.save();
      console.log('Admin user created: admin@taskmanager.com / admin123');
    }

    // Check if stages exist
    const stageCount = await Stage.countDocuments();
    if (stageCount === 0) {
      // Create default stages
      const stages = [
        { name: 'To Do', order: 0 },
        { name: 'In Progress', order: 1 },
        { name: 'Review', order: 2 },
        { name: 'Done', order: 3 }
      ];

      for (const stageData of stages) {
        const stage = new Stage(stageData);
        await stage.save();
      }
      console.log('Default stages created');
    } else {
      console.log('Stages already exist');
    }

    console.log('Seed completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();

import Bug from '../models/Bug.js';

const seedBugs = async () => {
  try {
    // Clear existing bugs
    await Bug.deleteMany({});

    // Create sample bugs
    const sampleBugs = [
      {
        title: 'Login Issue',
        description: 'User cannot log in with valid credentials',
        category: 'Authentication',
        priority: 'High',
        status: 'Open',
        reporter: 'user1',
      },
      {
        title: 'Database Connection Timeout',
        description: 'Intermittent connection issues with MongoDB',
        category: 'Database',
        priority: 'Critical',
        status: 'In Progress',
        reporter: 'admin',
      },
      {
        title: 'UI Bug',
        description: 'Button alignment issue on mobile view',
        category: 'UI/UX',
        priority: 'Medium',
        status: 'Open',
        reporter: 'user2',
      },
      {
        title: 'API Timeout',
        description: 'Endpoints taking too long to respond',
        category: 'Performance',
        priority: 'Medium',
        status: 'Open',
        reporter: 'admin',
      },
      {
        title: 'Data Validation Error',
        description: 'Invalid data format submitted',
        category: 'Validation',
        priority: 'Medium',
        status: 'Open',
        reporter: 'user3',
      },
    ];

    const createdBugs = await Bug.insertMany(sampleBugs);
    console.log(`Seeded ${createdBugs.length} bugs`);
  } catch (error) {
    console.error('Error seeding bugs:', error.message);
  }
};

seedBugs();
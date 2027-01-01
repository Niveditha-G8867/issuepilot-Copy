import mongoose from 'mongoose';
import connectDB from '../src/config/db.js';
import Bug from '../src/models/Bug.js';

const sampleBugs = [
  ['Login fails with valid credentials', 'Users see an error after entering a correct email and password.', 'Authentication', 'High', 'Open', 'Priya'],
  ['Database connection timeout', 'Requests intermittently fail while connecting to MongoDB under load.', 'Database', 'Critical', 'In Progress', 'Arjun'],
  ['Button misaligned on mobile', 'The submit button overflows the form card on screens below 360px.', 'UI/UX', 'Medium', 'Open', 'Sneha'],
  ['Slow response on bug list', 'The list endpoint takes several seconds when there are many records.', 'Performance', 'Medium', 'Open', 'Rahul'],
  ['Empty title accepted by form', 'A title made only of spaces passes the client-side check.', 'Validation', 'Low', 'Resolved', 'Priya'],
  ['CORS error on API calls', 'The browser blocks requests from the frontend development server.', 'Backend', 'High', 'Resolved', 'Arjun'],
].map(([title, description, category, priority, status, reporter]) => ({ title, description, category, priority, status, reporter }));

await connectDB();
try {
  await Bug.deleteMany({});
  const created = await Bug.insertMany(sampleBugs);
  console.log(`Seeded ${created.length} bugs`);
} catch (error) {
  console.error('Error seeding bugs:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

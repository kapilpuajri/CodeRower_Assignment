const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');

const app = express();
const PORT = 8080;

// MongoDB connection string
const MONGODB_URI = 'mongodb+srv://development:X3TcC8tKnI5JINuR@betalive.9sakb.gcp.mongodb.net/database';

// Middleware
app.use(cors());
app.use(express.json());

let db;
let client;

// Connect to MongoDB
async function connectDB() {
  try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db('database');
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
}

// Task 1: GET endpoint - Get configuration by ID
app.get('/api/configurations/:id', async (req, res) => {
  try {
    const configId = req.params.id;
    const collection = db.collection('configurations');
    
    const config = await collection.findOne({ configurationId: configId });
    
    if (!config) {
      return res.status(404).json({ error: 'Configuration not found' });
    }
    
    // Return the 2D array
    const result = config.data || [];
    
    res.json(result);
  } catch (error) {
    console.error('Error fetching configuration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Task 2: PUT endpoint - Update remark
app.put('/api/configurations/:id', async (req, res) => {
  try {
    const configId = req.params.id;
    const { remark } = req.body;
    
    if (!remark) {
      return res.status(400).json({ error: 'Remark is required' });
    }
    
    const collection = db.collection('configurations');
    
    const result = await collection.updateOne(
      { configurationId: configId },
      { $set: { remark: remark } }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Configuration not found' });
    }
    
    res.json({ message: 'success' });
  } catch (error) {
    console.error('Error updating configuration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});



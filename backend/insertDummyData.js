const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb+srv://development:X3TcC8tKnI5JINuR@betalive.9sakb.gcp.mongodb.net/database';

async function insertDummyData() {
  let client;
  
  try {
    
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db('database');
    const collection = db.collection('configurations');
    
    console.log('Clearing existing configurations...');
    await collection.deleteMany({});
    console.log('Existing data cleared.');
    
    const dummyData = [
      {
        configId: 'qwertyuiop',
        configurationId: 'qwertyuiop',
        data: [
          ['sym1', 'sym2', 'sym3'],
          ['sym4', 'sym6', 'sym8'],
          ['sym5', 'sym1', 'sym0']
        ],
        remark: 'Initial configuration'
      },
      {
        configId: 'test123',
        configurationId: 'test123',
        data: [
          ['A', 'B', 'C'],
          ['D', 'E', 'F'],
          ['G', 'H', 'I']
        ],
        remark: 'Test configuration'
      },
      {
        configId: 'demo456',
        configurationId: 'demo456',
        data: [
          ['x1', 'x2', 'x3'],
          ['y1', 'y2', 'y3'],
          ['z1', 'z2', 'z3']
        ],
        remark: 'Demo configuration'
      }
    ];
    
    console.log('Inserting dummy data...');
    let insertedCount = 0;
    for (const doc of dummyData) {
      try {
        await collection.insertOne(doc);
        insertedCount++;
        console.log(`✓ Inserted: ${doc.configId}`);
      } catch (error) {
        if (error.code === 11000) {
          console.log(`⚠ Already exists: ${doc.configId} (skipping)`);
        } else {
          console.error(`✗ Error inserting ${doc.configId}:`, error.message);
        }
      }
    }
    console.log(`\nSuccessfully inserted ${insertedCount} documents`);
    
    console.log('\nInserted configurations:');
    for (const doc of dummyData) {
      console.log(`- ID: ${doc.configId}`);
      console.log(`  Data: ${JSON.stringify(doc.data)}`);
      console.log(`  Remark: ${doc.remark}\n`);
    }
    
    console.log('Dummy data insertion completed!');
    
  } catch (error) {
    console.error('Error inserting dummy data:', error);
  } finally {
    if (client) {
      await client.close();
      console.log('MongoDB connection closed');
    }
  }
}

insertDummyData();

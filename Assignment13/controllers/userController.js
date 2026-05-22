const mysqlPool = require('../config/db.mysql');
const { connectMongoDB } = require('../config/db.mongodb');

exports.createUser = async (req, res) => {
  const { username, email } = req.body;

  try {
    // 1. Insert into MySQL (Structured Transactional Data)
    const mysqlQuery = 'INSERT INTO users (username, email) VALUES (?, ?)';
    const [result] = await mysqlPool.execute(mysqlQuery, [username, email]);
    const newUserId = result.insertId;

    // 2. Get Mongo DB instance & log the event (Unstructured/Flexible Data)
    const mongoDb = await connectMongoDB();
    const logsCollection = mongoDb.collection('user_activity_logs');
    
    await logsCollection.insertOne({
      userId: newUserId,
      action: 'USER_REGISTRATION',
      timestamp: new Date(),
      metadata: { ip: req.ip, userAgent: req.headers['user-agent'] }
    });

    // 3. Respond back to client
    res.status(201).json({
      success: true,
      message: 'User created and activity logged successfully!',
      data: { id: newUserId, username, email }
    });

  } catch (error) {
    console.error('Controller Error:', error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
};
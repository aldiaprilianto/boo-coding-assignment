const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongo = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return mongoose.connection;

    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();

    await mongoose.connect(uri);
    console.log('connected to mongodb memory server');
    return mongoose.connection;
};

const disconnectDB = async () => {
    if (mongoose.connection.readyState !== 0) {
        try {
            await mongoose.connection.dropDatabase();
            await mongoose.connection.close();
        } catch (err) { }
    }
    if (mongo) await mongo.stop();
};

module.exports = { connectDB, disconnectDB };

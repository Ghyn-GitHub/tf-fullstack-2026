const mongoose = require('mongoose');

const connectMongoDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('Falta la variable MONGO_URI');
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB conectado');
};

module.exports = connectMongoDB;

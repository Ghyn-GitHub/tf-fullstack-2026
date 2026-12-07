require('dotenv').config();

const app = require('./app');
const connectMongoDB = require('./config/mongoDB');
const { connectSqlDB } = require('./config/sqlDB');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectMongoDB();
    await connectSqlDB();

    app.listen(PORT, (error) => {
      if (error) {
        console.error('Error al abrir el puerto:', error.message);
        process.exit(1);
      }

      console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error.message);
    process.exit(1);
  }
};

startServer();

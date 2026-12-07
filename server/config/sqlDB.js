const { Sequelize } = require('sequelize');

if (!process.env.DATABASE_URL) {
  throw new Error('Falta la variable DATABASE_URL');
}

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  pool: { max: 5 },
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Solo para demo con datos ficticios
    },
  },
});

const connectSqlDB = async () => {
  await sequelize.authenticate();
  console.log('PostgreSQL conectado');
};

module.exports = { sequelize, connectSqlDB };

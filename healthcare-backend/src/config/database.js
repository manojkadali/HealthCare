import { Sequelize } from 'sequelize';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL not set in environment!');
}

export const sequelize = new Sequelize(connectionString, {
  logging: false,
  dialect: 'postgres',
  dialectOptions: {},
});

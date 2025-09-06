import 'dotenv/config';   

import app from './app.js';
import { sequelize } from './models/index.js';

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await sequelize.authenticate();
  
    await sequelize.sync({ alter: false });
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}
start();
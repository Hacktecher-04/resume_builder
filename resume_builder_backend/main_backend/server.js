require('dotenv').config();
const app = require('./src/app');
const connectToDb = require('./src/db/db');
const initSettings = require("./src/utils/initSettings")

const Port = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectToDb();
    await initSettings();
    app.listen(Port, () => {
      console.log(`Server is running on port ${Port}`);
    });
  } catch (error) {
    console.error('Failed to connect to the database. Server is not starting.', error);
    process.exit(1);
  }
};

startServer();
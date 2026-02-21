import dotenv from "dotenv"
dotenv.config()
import app from "./src/app.js";
import connectDb from "./src/db/db.js";
import initSetting from "./src/utils/initSettings.js"

const PORT = process.env.PORT || 3000;

connectDb()

initSetting()

app.listen(PORT, () => {
  console.log(`✅ Users Server is running on http://localhost:${PORT}`);
});
import dotenv from "dotenv"
dotenv.config();
import app from "./src/app.js"
import connectDb from "./src/db/db.js"

connectDb()

const Port = process.env.PORT || 3000

app.listen(Port, () => {
    console.log(`Resume Builder server is running on http://localhost:${Port}`)
})
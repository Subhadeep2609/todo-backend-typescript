import express, { Application} from "express"
import dotenv from "dotenv"
import { dbConnect } from "./config/dbConnect";
import todoRoute from "./route/todoRoute";
dotenv.config()

const app:Application = express()

const port = (process.env.PORT) || 9000;

app.use(express.json())
app.use("/",todoRoute)
dbConnect()

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})

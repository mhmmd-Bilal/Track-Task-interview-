import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"
import { notFound, errorHandler } from "./middlewares/errorMiddleware.js"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

dotenv.config()

connectDb()

const port = process.env.PORT || 4000

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use(cors())

app.use(cookieParser())


app.use("/api/user",userRoutes)
app.use("/api/tasks",taskRoutes)

app.use(notFound)
app.use(errorHandler)




// Vercel runs the exported app as a serverless function; listen only when running locally
if (!process.env.VERCEL) {
  app.listen(port,()=>console.log("Server Started"))
}

export default app
import express from "express"
import notesRoutes from "./routes/notesRoutes.js"
import { connectDb } from "./config/db.js";
import dotenv from "dotenv"
import ratelimiter from "./middleware/rateLimiter.js";
import cors from 'cors'

dotenv.config();
const port = process.env.PORT || 5001
const app = express();

app.use(cors({
    origin:"http://localhost:5173"
}));

app.use(express.json());

app.use(ratelimiter);




app.use((req, res, next) => {
    console.log(`req method is ${req.method} & req url is ${req.url}`);
    next()
})

app.use("/api/notes" , notesRoutes)

connectDb().then (() => {
    app.listen(port,() => {
     console.log("Server started on PORT:", port)
})

})

 
import express from "express";
import cors from "cors";
import userRouter from "./routes/user.routes.js";
import captainRouter from "./routes/captain.routes.js";
import rideRouter from "./routes/ride.routes.js";
import cookieParser from "cookie-parser";


const app = express();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));

app.use("/users",userRouter);
app.use("/captain",captainRouter);
app.use("/rides", rideRouter);

app.get('/',(req, res)=>{
    res.json({ message: 'ReadyToGo API is running' })
})


export default app;


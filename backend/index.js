import express from 'express'
import PinRoutes from './routes/pin.route.js'
import connectDB from './utils/connectDB.js';
import UserRoute from "./routes/user.route.js"
import './models/user.model.js';
import './models/pin.model.js';
import './models/comment.model.js';
import './models/board.model.js';
import cors from"cors"
const app= express();
app.use(cors());
app.use("/pins",PinRoutes);
app.use("/users",UserRoute);
app.listen(3001,()=>{
    connectDB();
    console.log("server is running");
});
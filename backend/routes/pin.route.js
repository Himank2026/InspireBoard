import express from "express"
import { getPins,getPin } from "../controllers/pin.controller.js";
const Router=express.Router();

Router.get("/",getPins);
Router.get("/:id",getPin);
export default Router;

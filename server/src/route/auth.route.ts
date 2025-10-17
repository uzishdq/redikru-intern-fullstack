import { Router } from "express";
import { AuthController } from "../controller/auth.controller";

const authRouter = Router();
const controller = new AuthController();

authRouter.post("/register", controller.register);
authRouter.post("/login", controller.login);

export default authRouter;

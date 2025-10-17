import { Router } from "express";
import { ProductController } from "../controller/product.controller";
import { authenticate } from "../middleware/auth.middleware";

const productRouter = Router();
const controller = new ProductController();

productRouter.post("/", authenticate, controller.create);
productRouter.get("/", authenticate, controller.getAll);
productRouter.get("/:id", authenticate, controller.getById);
productRouter.put("/:id", authenticate, controller.update);
productRouter.delete("/:id", authenticate, controller.delete);

export default productRouter;

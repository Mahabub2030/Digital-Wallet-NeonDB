import { Router } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import * as controller from "./user.controller";
import { checkAuth } from "../../middleware/checkAuth";

const userRouter = Router();

userRouter.post("/create", asyncHandler(controller.createUser));
userRouter.get("/", asyncHandler, controller.getAllUsers);
userRouter.get("/me", checkAuth("admin", "user"), controller.getMe);
userRouter.get("/:id", asyncHandler(controller.getUserById));
userRouter.put("/:id", asyncHandler(controller.updateUser));
userRouter.delete("/:id", asyncHandler(controller.deleteUser));

export default userRouter;

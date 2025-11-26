import express from "express";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import { validate } from "../middleware/validate.js";
import { userValidationRules } from "../validators/userValidator.js";

const router = express.Router();

router.get("/getUsers", getUsers);

router.post("/createUser", validate(userValidationRules), createUser);

router.put("/updateUser/:id", validate(userValidationRules), updateUser);

router.delete("/deleteUser/:id", deleteUser);

export default router;

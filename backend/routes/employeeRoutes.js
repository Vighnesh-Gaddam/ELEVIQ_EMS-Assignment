import express from "express";
import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getEmployees)
  .post(upload.single("profileImage"), createEmployee);

router
  .route("/:id")
  .get(getEmployeeById)
  .put(upload.single("profileImage"), updateEmployee)
  .delete(deleteEmployee);

export default router;

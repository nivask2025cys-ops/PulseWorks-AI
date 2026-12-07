const express = require("express");
const controller = require("../controllers/employeeController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Require authentication for every employee API endpoint
router.use(authMiddleware);

router.get("/", authorizeRoles("admin", "hr", "employee"), controller.getEmployees);

router.get("/:id", authorizeRoles("admin", "hr", "employee"), controller.getEmployeeById);

router.post("/", authorizeRoles("admin", "hr"), controller.createEmployee);

router.put("/:id", authorizeRoles("admin", "hr"), controller.updateEmployee);

router.delete("/:id", authorizeRoles("admin"), controller.deleteEmployee);

module.exports = router;
const express = require("express");
const router = express.Router();

const {
  createEmployee,
  getEmployees,
} = require("../controllers/employeeController");
const verifyToken = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/", verifyToken, upload.single("photo"), createEmployee);
router.get("/", verifyToken, getEmployees);

module.exports = router;

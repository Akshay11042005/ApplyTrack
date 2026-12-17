
const express = require("express");

const {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  getDashboardStats
} = require("../controllers/applicationController");

const router = express.Router();

router.get("/", getApplications);
router.get("/stats", getDashboardStats);
router.get("/:id", getApplicationById);
router.post("/", createApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

module.exports = router;

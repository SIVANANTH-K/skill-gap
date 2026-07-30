const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const jobController = require('../controllers/jobController');

// GET /api/jobs/live?role=Data%20Scientist
// We keep it protected by authMiddleware so only logged-in users get job API access
router.get('/live', authMiddleware, jobController.getLiveJobs);

module.exports = router;

const jobService = require('../services/jobService');

const getLiveJobs = async (req, res) => {
    try {
        const role = req.query.role;
        if (!role) {
            return res.status(400).json({ message: 'Role query parameter is required' });
        }
        
        const jobs = await jobService.getLiveJobs(role);
        res.json({ success: true, count: jobs.length, jobs });
    } catch (error) {
        console.error('Job Controller Error:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch live jobs', jobs: [] });
    }
};

module.exports = {
    getLiveJobs
};

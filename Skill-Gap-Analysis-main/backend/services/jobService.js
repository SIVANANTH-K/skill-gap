/**
 * jobService.js
 * Fetch live job openings based on the predicted role.
 * Uses Remotive API (no auth required) to get real live remote jobs globally as a robust fallback.
 * Allows easy switch to JSearch/RapidAPI via .env if a key is provided.
 */

const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

// Simple cache to prevent spamming the open API
const cache = new Map();
const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

const getLiveJobs = async (role) => {
    if (!role) return [];

    // Clean up role (e.g. "Software Engineer" -> "Software Engineer")
    let searchQuery = encodeURIComponent(role);

    if (cache.has(role)) {
        const cachedData = cache.get(role);
        if (Date.now() - cachedData.timestamp < CACHE_TTL) {
            console.log(`[JobService] Returning cached jobs for role: ${role}`);
            return cachedData.jobs;
        }
    }

    try {
        console.log(`[JobService] Fetching real live jobs for: ${role}`);
        let jobsList = [];

        // Example: If user put JSEARCH_API_KEY in .env, use RapidAPI. Otherwise fallback to Remotive.
        if (process.env.RAPIDAPI_KEY && process.env.USE_JSEARCH === "true") {
            const options = {
                method: 'GET',
                url: 'https://jsearch.p.rapidapi.com/search',
                params: { query: role, page: '1', num_pages: '1' },
                headers: {
                    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
                    'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
                }
            };
            const response = await axios.request(options);
            const data = response.data.data;
            jobsList = data.map(job => ({
                id: job.job_id,
                title: job.job_title,
                company: job.employer_name,
                companyLogo: job.employer_logo,
                location: job.job_city ? `${job.job_city}, ${job.job_country}` : 'Remote / Various',
                type: job.job_employment_type || 'Full-time',
                salary: job.job_min_salary ? `$${job.job_min_salary} - $${job.job_max_salary}` : 'Not Specified',
                applyLink: job.job_apply_link,
                source: 'JSearch / ' + (job.job_publisher || 'Web'),
                postedDate: job.job_posted_at_datetime_utc
            }));
        } else {
            // FALLBACK TO REMOTIVE (No API key needed, strictly real remote jobs)
            const response = await axios.get(`https://remotive.com/api/remote-jobs?search=${searchQuery}&limit=10`);
            const data = response.data.jobs || [];
            
            // Normalize remotive data
            jobsList = data.slice(0, 5).map(job => ({
                id: job.id,
                title: job.title,
                company: job.company_name,
                companyLogo: job.company_logo,
                location: job.candidate_required_location || 'Remote Global',
                type: job.job_type ? job.job_type.replace('_', ' ') : 'Full-time',
                salary: job.salary || 'Not Specified',
                applyLink: job.url,
                source: 'Remotive Live Global',
                postedDate: job.publication_date
            }));
        }

        cache.set(role, { timestamp: Date.now(), jobs: jobsList });
        return jobsList;

    } catch (error) {
        console.error('[JobService] API Error:', error.message);
        // Fallback: return empty array so UI can show "No jobs found" rather than crashing perfectly
        return [];
    }
};

module.exports = {
    getLiveJobs
};

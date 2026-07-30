const express = require('express');
const router = express.Router();
const multer = require('multer');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Configure multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(__dirname, '..', 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// POST endpoint to analyze resume
router.post('/analyze', upload.single('resume'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No resume file uploaded' });
    }

    const filePath = req.file.path;
    // Path to the python script
    const pyScriptPath = path.join(__dirname, '..', '..', 'ml', 'parse_resume.py');
    const pythonExecutable = path.join(__dirname, '..', '..', 'ml', 'venv', 'Scripts', 'python.exe');

    // Spawn python process using the virtual environment python
    const pythonProcess = spawn(pythonExecutable, [pyScriptPath, filePath], {
        cwd: path.resolve(__dirname, '../../ml')
    });

    let dataString = '';
    let errorString = '';

    pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        errorString += data.toString();
    });

    pythonProcess.on('close', (code) => {
        // Clean up the uploaded file after processing
        fs.unlink(filePath, (err) => {
            if (err) console.error("Could not delete uploaded file:", err);
        });

        if (code !== 0 || errorString) {
            console.error(`Python script exited with code ${code}: ${errorString}`);
            return res.status(500).json({ error: 'Failed to analyze resume' });
        }

        try {
            const parsedData = JSON.parse(dataString);
            if (parsedData.error) {
                return res.status(400).json({ error: parsedData.error });
            }

            // Dynamic Job Fetching logic
            const jobsDbPath = path.join(__dirname, '..', 'jobs_db.json');
            let recommendedJobs = [];

            if (fs.existsSync(jobsDbPath)) {
                try {
                    const jobsData = JSON.parse(fs.readFileSync(jobsDbPath, 'utf8'));
                    // Filter jobs that match the predicted role exactly
                    recommendedJobs = jobsData.filter(job => job.role === parsedData.predictedRole);
                } catch (dbErr) {
                    console.error("Error reading jobs_db.json:", dbErr);
                }
            } else {
                console.warn("jobs_db.json not found. Returning empty jobs array.");
            }

            // Append the fetched jobs, replacing the old recommendedCompanies array
            parsedData.recommendedJobs = recommendedJobs;
            // Also append a flag if no jobs are available
            parsedData.jobsAvailable = recommendedJobs.length > 0;

            res.status(200).json(parsedData);
        } catch (error) {
            console.error("Error parsing python output:", error, "\nRaw output:", dataString);
            res.status(500).json({ error: 'Failed to parse ML response' });
        }
    });
});

module.exports = router;

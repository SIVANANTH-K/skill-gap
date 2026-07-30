const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const SkillAnalysis = require('../models/SkillAnalysis');
const { spawn } = require('child_process');
const path = require('path');
const simulationService = require('../services/simulationService');

router.post('/', authMiddleware, async (req, res) => {
    const { skills } = req.body;

    if (!skills || skills.length === 0) {
        return res.status(400).json({ message: 'Please provide skills' });
    }

    const skillsString = skills.join(', ');

    // Path to the Python script and venv executable
    const pythonScriptPath = path.resolve(__dirname, '../../ml/predict.py');
    const pythonExecutable = path.resolve(__dirname, '../../ml/venv/Scripts/python.exe');

    // Use venv python if available, otherwise fallback to system python (though we strongly prefer venv)
    const pythonProcess = spawn(pythonExecutable, [pythonScriptPath, skillsString], {
        cwd: path.resolve(__dirname, '../../ml')
    });

    let dataString = '';

    pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        console.error(`Python Error: ${data}`);
    });

    pythonProcess.on('close', async (code) => {
        if (code !== 0) {
            return res.status(500).json({ message: 'Error analyzing skills' });
        }

        try {
            const result = JSON.parse(dataString);

            if (result.error) {
                return res.status(500).json({ message: result.error });
            }

            // Generate AI Digital Twin Simulation
            const simulation = simulationService.generateSimulation(
                result.predictedRole,
                result.confidenceScore,
                result.missingSkills,
                result.recommendedSkills
            );

            // Merge into result
            result.simulationResults = simulation.simulationResults;
            result.careerTimeline = simulation.careerTimeline;
            result.comparisonPaths = simulation.comparisonPaths;
            result.aiInsight = simulation.aiInsight;

            // Save Analysis to DB
            const newAnalysis = new SkillAnalysis({
                userId: req.user.id,
                predictedRole: result.predictedRole,
                confidenceScore: result.confidenceScore,
                missingSkills: result.missingSkills,
                recommendedSkills: result.recommendedSkills,
                simulationResults: result.simulationResults,
                careerTimeline: result.careerTimeline,
                comparisonPaths: result.comparisonPaths,
                aiInsight: result.aiInsight
            });

            await newAnalysis.save();

            res.json(result);
        } catch (err) {
            console.error('Error parsing JSON from Python:', err);
            res.status(500).json({ message: 'Error parsing analysis results' });
        }
    });
});

// GET /api/analyze/history
router.get('/history', authMiddleware, async (req, res) => {
    try {
        const history = await SkillAnalysis.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(history);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;

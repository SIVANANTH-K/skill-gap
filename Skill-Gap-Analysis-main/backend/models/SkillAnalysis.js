const mongoose = require('mongoose');

const SkillAnalysisSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    predictedRole: {
        type: String,
        required: true,
    },
    confidenceScore: {
        type: Number,
        required: true,
    },
    missingSkills: {
        type: [String],
        default: [],
    },
    recommendedSkills: {
        type: [String],
        default: [],
    },
    simulationResults: { type: Array, default: [] },
    careerTimeline: { type: Array, default: [] },
    comparisonPaths: { type: Array, default: [] },
    aiInsight: { type: String, default: "" },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('SkillAnalysis', SkillAnalysisSchema);

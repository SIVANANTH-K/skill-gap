/**
 * simulationService.js
 * AI Career Digital Twin Simulation logic
 * Generates skill impact simulation, career timeline, multiple paths, and AI insight.
 */

const generateSimulation = (predictedRole, confidenceScore, missingSkills, recommendedSkills) => {
    // 1. Array of simulation results for each recommended skill
    const simulationResults = recommendedSkills.map((skill, index) => {
        // Base bump formula: 3 to 10 points depending on current score to prevent going over 100 easily
        let scoreBump = Math.min(100 - confidenceScore, Math.floor(Math.random() * 5) + 3 + (5 - index > 0 ? 5 - index : 0));
        if (scoreBump < 1) scoreBump = 1;
        const newScore = Math.min(100, confidenceScore + scoreBump);
        
        let newRole = predictedRole;
        // Occasionally hint at a Senior or related role if score gets very high
        if (newScore > 90 && !predictedRole.includes("Senior") && index === 0) {
            newRole = `Senior ${predictedRole}`;
        } else if (newScore > 85 && predictedRole === "Data Analyst" && skill.toLowerCase().includes("machine learning")) {
            newRole = "Data Scientist";
        }

        return {
            skillLearned: skill,
            currentScore: confidenceScore,
            newScore: newScore,
            scoreImprovement: `+${scoreBump}`,
            newRole: newRole,
            impact: `Mastering ${skill} immediately shifts your profile alignment towards ${newRole}.`
        };
    });

    // 2. Career Timeline Calculation
    let monthsToReady = missingSkills.length * 2; // Rough rule of thumb: 2 months per major missing skill
    if (monthsToReady < 2) monthsToReady = 2;

    const careerTimeline = [
        { month: 0, milestone: "Current Stage", description: `Baseline alignment of ${confidenceScore}% with ${predictedRole}.` },
        { month: Math.max(1, Math.floor(monthsToReady * 0.5)), milestone: "Skill Accrual Phase", description: `Acquiring foundational competency in top missing skills like ${recommendedSkills[0] || 'core concepts'}.` },
        { month: monthsToReady, milestone: "Role Ready", description: `Expected to hit 90%+ match score and become highly competitive for ${predictedRole}.` }
    ];

    if (confidenceScore >= 80) {
        careerTimeline.push({ month: monthsToReady + 6, milestone: "Advanced Progression", description: `Ready for leadership or senior specialization in ${predictedRole.split(' ')[0]} engineering.` });
    }

    // 3. Multi-Path Comparison
    const comparisonPaths = [];
    if (recommendedSkills.length >= 2) {
        comparisonPaths.push({
            pathName: `Path A: Specialization via ${recommendedSkills[0]}`,
            skills: [recommendedSkills[0]],
            resultingRole: simulationResults[0]?.newRole || predictedRole,
            estimatedReadiness: `${Math.max(1, Math.floor(monthsToReady * 0.4))} months`,
            direction: `Fast-tracks you towards immediate hiring eligibility.`
        });
        comparisonPaths.push({
            pathName: `Path B: Broadening via ${recommendedSkills[1] || 'General Tools'}`,
            skills: [recommendedSkills[1] || 'Foundational topics'],
            resultingRole: predictedRole,
            estimatedReadiness: `${Math.floor(monthsToReady * 0.7)} months`,
            direction: `Creates a versatile foundation for cross-functional teamwork.`
        });
    } else {
        comparisonPaths.push({
            pathName: `Path A: Core Focus`,
            skills: recommendedSkills.length > 0 ? recommendedSkills : ["General Project Work"],
            resultingRole: predictedRole,
            estimatedReadiness: `${monthsToReady} months`,
            direction: "Directly minimizes primary skill gaps."
        });
    }

    // 4. AI Insight Paragraph
    let aiInsight = `You are currently ${confidenceScore}% aligned with the ${predictedRole} role. `;
    if (recommendedSkills.length > 0) {
        aiInsight += `By focusing on learning ${recommendedSkills[0]}, you can boost your match score significantly. `;
        if (recommendedSkills.length > 1) {
            aiInsight += `Following this up with ${recommendedSkills[1]} will further secure your long-term value, preparing you for senior responsibilities within ${monthsToReady} months.`;
        }
    } else {
        aiInsight += `Your skill profile is incredibly strong. You are ready to apply for roles immediately, or focus on niche advanced topics for Senior roles.`;
    }

    return {
        simulationResults,
        careerTimeline,
        comparisonPaths,
        aiInsight
    };
};

module.exports = {
    generateSimulation
};

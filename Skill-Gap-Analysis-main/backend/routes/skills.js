const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// GET /api/skills
// Return all roles and their skills mapping
router.get('/', (req, res) => {
    try {
        const filePath = path.join(__dirname, '../roles_skills.json');
        const data = fs.readFileSync(filePath, 'utf8');
        const rolesSkills = JSON.parse(data);
        res.json(rolesSkills);
    } catch (err) {
        console.error('Error reading roles_skills.json:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /api/skills/:role
// Return skills for a specific role
router.get('/:role', (req, res) => {
    try {
        const role = req.params.role;
        const filePath = path.join(__dirname, '../roles_skills.json');
        const data = fs.readFileSync(filePath, 'utf8');
        const rolesSkills = JSON.parse(data);

        // Case-insensitive match for the role
        const matchedRoleKey = Object.keys(rolesSkills).find(
            r => r.toLowerCase() === role.toLowerCase()
        );

        if (matchedRoleKey) {
            res.json({ role: matchedRoleKey, skills: rolesSkills[matchedRoleKey] });
        } else {
            res.status(404).json({ message: 'Role not found' });
        }
    } catch (err) {
        console.error('Error reading roles_skills.json:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;

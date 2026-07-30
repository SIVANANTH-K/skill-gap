const path = require('path');
const fs = require('fs');
const FormData = require('form-data');
const axios = require('axios');

async function testUpload() {
    const filePath = path.join(__dirname, 'ml', 'mech_resume.pdf');
    const form = new FormData();
    form.append('resume', fs.createReadStream(filePath));

    try {
        const response = await axios.post('http://localhost:5000/api/resume/analyze', form, {
            headers: form.getHeaders(),
        });
        console.log("Success Mechanical Engineer:\n", JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error("Error:\n", error.response ? error.response.data : error.message);
    }
}

testUpload();

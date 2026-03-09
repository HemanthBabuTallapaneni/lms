const fs = require('fs');
const files = [
    'App.jsx',
    'components/Navbar.jsx',
    'pages/Welcome.jsx',
    'pages/Login.jsx',
    'pages/Signup.jsx',
    'pages/Dashboard.jsx',
    'pages/Course.jsx'
];

files.forEach(f => {
    const p = 'c:/Projects/LMS/UpGrade/frontend/src/' + f;
    let content = fs.readFileSync(p, 'utf8');
    if (!content.includes("import React from 'react'")) {
        fs.writeFileSync(p, "import React from 'react';\n" + content);
    }
});
console.log('Fixed React imports.');

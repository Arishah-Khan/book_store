const fs = require('fs');
const path = require('path');

const filesToFix = [
    'components/common/Navbar.tsx',
    'hooks/useAuth.ts',
    'pages/Cart.tsx',
    'pages/Checkout.tsx',
    'pages/Login.tsx',
    'pages/Register.tsx',
    'pages/ResetPassword.tsx'
];

filesToFix.forEach(file => {
    const fullPath = path.join(__dirname, 'src', file);
    if (fs.existsSync(fullPath)) {
        let content = fs.readFileSync(fullPath, 'utf8');
        content = content.replace(/navigate\(/g, 'navigate.push(');
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Fixed', file);
    }
});

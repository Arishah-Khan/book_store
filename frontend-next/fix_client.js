const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walk(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walk(dirPath, callback) : callback(dirPath);
    });
}

walk(srcDir, (filePath) => {
    if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;
    if (filePath.includes(path.join('src', 'app'))) return;

    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // 1. Move "use client" to the absolute top
    if (content.includes('"use client";') || content.includes("'use client';")) {
        content = content.replace(/"use client";\n?/g, '');
        content = content.replace(/'use client';\n?/g, '');
        content = '"use client";\n' + content.trimStart();
    } else if (filePath.includes('pages') || filePath.includes('components') || filePath.includes('Layout')) {
        content = '"use client";\n' + content;
    }

    // 2. Remove Helmet
    content = content.replace(/import\s+{\s*Helmet\s*}\s*from\s+["']react-helmet-async["'];?/g, '');
    content = content.replace(/<Helmet>[\s\S]*?<\/Helmet>/g, '');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Fixed: ${filePath}`);
    }
});

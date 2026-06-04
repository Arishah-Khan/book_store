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
    if (filePath.includes(path.join('src', 'app'))) return; // Skip app directory itself

    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // 1. Prepend "use client" if it's a UI file and doesn't have it
    if ((filePath.includes('pages') || filePath.includes('components') || filePath.includes('Layout')) && filePath.endsWith('.tsx')) {
        if (!content.includes('"use client"') && !content.includes("'use client'")) {
            content = '"use client";\n\n' + content;
        }
    }

    // 2. Replace react-router-dom Link with next/link
    // Find: import { ..., Link, ... } from "react-router-dom"
    // It's easier to just replace <Link to=... with <Link href=...
    content = content.replace(/<Link([^>]*?)to=/g, '<Link$1href=');
    
    if (content.includes('from "react-router-dom"') || content.includes("from 'react-router-dom'")) {
        // Extract Link if imported and add next/link import
        if (content.match(/\bLink\b/)) {
            content = content.replace(/import\s+{([^}]*?)}\s+from\s+["']react-router-dom["']/g, (match, p1) => {
                const parts = p1.split(',').map(s => s.trim()).filter(s => s !== 'Link' && s !== '');
                let res = `import Link from "next/link";\n`;
                if (parts.length > 0) {
                    res += `import { ${parts.join(', ')} } from "react-router-dom";`;
                }
                return res;
            });
        }
        
        // Replace useNavigate with useRouter
        if (content.includes('useNavigate')) {
            content = content.replace(/useNavigate/g, 'useRouter');
            content = content.replace(/import\s+{\s*useRouter[^}]*}\s*from\s+["']react-router-dom["'];?/, ''); // if we accidentally replaced
            if (!content.includes('next/navigation')) {
                content = `import { useRouter } from "next/navigation";\n` + content;
            }
        }
        
        // Replace useParams
        if (content.includes('useParams')) {
            if (!content.includes('next/navigation')) {
                content = `import { useParams } from "next/navigation";\n` + content;
            }
        }

        // Clean up empty react-router-dom imports
        content = content.replace(/import\s*{\s*}\s*from\s+["']react-router-dom["'];?/g, '');
    }

    // 3. React Router uses <NavLink>, which next/link doesn't support directly, let's just replace NavLink with Link
    if (content.includes('<NavLink')) {
        content = content.replace(/<NavLink/g, '<Link');
        content = content.replace(/<\/NavLink>/g, '</Link>');
        content = content.replace(/\bNavLink\b/g, 'Link');
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    }
});

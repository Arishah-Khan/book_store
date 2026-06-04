const fs = require('fs');
const path = require('path');

const replaceInFile = (relPath, replacements) => {
    const fullPath = path.join(__dirname, 'src', relPath);
    if (!fs.existsSync(fullPath)) return;
    let content = fs.readFileSync(fullPath, 'utf8');
    replacements.forEach(([regex, replacement]) => {
        content = content.replace(regex, replacement);
    });
    fs.writeFileSync(fullPath, content, 'utf8');
};

// 1. MainLayout.tsx
replaceInFile('Layout/MainLayout.tsx', [
    [/import { Outlet, useLocation } from "react-router-dom"/g, 'import { usePathname } from "next/navigation"'],
    [/const location = useLocation\(\)/g, 'const pathname = usePathname()'],
    [/location\.pathname/g, 'pathname']
]);

// 2. Sidebar.tsx
replaceInFile('components/admin/Sidebar.tsx', [
    [/import { useLocation } from "react-router-dom";;/g, 'import { usePathname } from "next/navigation";'],
    [/const location = useLocation\(\)/g, 'const pathname = usePathname()'],
    [/location\.pathname/g, 'pathname']
]);

// 3. AdminRoute & ProtectedRoute
replaceInFile('components/common/AdminRoute.tsx', [
    [/import { Navigate } from "react-router-dom"/g, 'import { useRouter } from "next/navigation"\nimport { useEffect } from "react"'],
    [/return <Navigate to="\/" \/>/g, 'return null; // Next.js handles via useEffect'],
    [/const { user } = useSelector\(\(state: RootState\) => state\.auth\)/g, `const { user } = useSelector((state: RootState) => state.auth)\n    const router = useRouter()\n    useEffect(() => { if (!user || user.role !== "admin") router.push("/") }, [user, router])`]
]);

replaceInFile('components/common/ProtectedRoute.tsx', [
    [/import { Navigate } from "react-router-dom"/g, 'import { useRouter } from "next/navigation"\nimport { useEffect } from "react"'],
    [/return <Navigate to="\/login" \/>/g, 'return null; // Next.js handles via useEffect'],
    [/const { isLoggedIn } = useSelector\(\(state: RootState\) => state\.auth\)/g, `const { isLoggedIn } = useSelector((state: RootState) => state.auth)\n    const router = useRouter()\n    useEffect(() => { if (!isLoggedIn) router.push("/login") }, [isLoggedIn, router])`]
]);

// 4. Remove useParams from react-router-dom
replaceInFile('pages/BookDetail.tsx', [
    [/import { useParams } from "react-router-dom";\n/g, '']
]);
replaceInFile('pages/OrderDetail.tsx', [
    [/import { useParams } from "react-router-dom";\n/g, '']
]);

// 5. Books.tsx useSearchParams
replaceInFile('pages/Books.tsx', [
    [/import { useSearchParams } from "react-router-dom"/g, 'import { useSearchParams } from "next/navigation"']
]);

console.log('Fixed react-router-dom remnants');

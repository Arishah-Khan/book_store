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

// Fix MainLayout.tsx cleanly
const mainLayoutContent = `"use client";
import { usePathname } from "next/navigation"
import Navbar from "../components/common/Navbar"
import Footer from "../components/common/Footer"

export default function MainLayout({ children }: { children?: React.ReactNode }) {
    const pathname = usePathname()

    const hideLayoutRoutes = [
        "/login",
        "/register",
        "/forgot-password"
    ]

    const hideLayout =
        hideLayoutRoutes.includes(pathname) ||
        pathname.startsWith("/reset-password")

    return (
        <div className="flex min-h-screen flex-col bg-[#F9F9F9] dark:bg-gray-900 transition-colors duration-300">
            {!hideLayout && <Navbar />}
            <main className="flex-1 w-full pt-16">
                {children}
            </main>
            {!hideLayout && <Footer />}
        </div>
    )
}
`;
fs.writeFileSync(path.join(__dirname, 'src/Layout/MainLayout.tsx'), mainLayoutContent, 'utf8');

// Fix AdminRootLayout.tsx
replaceInFile('Layout/AdminRootLayout.tsx', [
    [/export default AdminRootLayout\n/g, ''],
    [/import Sidebar from "\.\.\/components\/common\/Sidebar"/g, 'import Sidebar from "../components/admin/Sidebar"']
]);

// Fix Sidebar.tsx
replaceInFile('components/admin/Sidebar.tsx', [
    [/import Link from "next\/link";\nimport Link from "next\/link";/g, 'import Link from "next/link";']
]);

// Fix BookDetail.tsx
replaceInFile('pages/BookDetail.tsx', [
    [/import { useParams } from "react-router-dom";\n/g, '']
]);

// Fix OrderDetail.tsx
replaceInFile('pages/OrderDetail.tsx', [
    [/import { useParams } from "react-router-dom";\n/g, '']
]);

// Fix ClientProviders.tsx
replaceInFile('components/ClientProviders.tsx', [
    [/import { store } from "\.\.\/store";/g, 'import { store } from "../store/store";']
]);

// Fix button.tsx
replaceInFile('components/ui/button.tsx', [
    [/import { Slot } from "radix-ui"/g, 'import { Slot } from "@radix-ui/react-slot"']
]);

console.log('Build errors patched.');

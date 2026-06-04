const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, 'src', 'app');

const routes = [
    { path: '/', component: 'Home', title: 'Suleman Books | Home' },
    { path: '/books', component: 'Books', title: 'Browse Books | Suleman Books' },
    { path: '/books/[id]', component: 'BookDetail', title: 'Book Details | Suleman Books' },
    { path: '/cart', component: 'Cart', title: 'Your Cart | Suleman Books' },
    { path: '/checkout', component: 'Checkout', title: 'Checkout | Suleman Books' },
    { path: '/login', component: 'Login', title: 'Login | Suleman Books' },
    { path: '/register', component: 'Register', title: 'Register | Suleman Books' },
    { path: '/profile', component: 'Profile', title: 'My Profile | Suleman Books' },
    { path: '/orders', component: 'Orders', title: 'My Orders | Suleman Books' },
    { path: '/orders/[id]', component: 'OrderDetail', title: 'Order Details | Suleman Books' },
    { path: '/wishlist', component: 'Wishlist', title: 'My Wishlist | Suleman Books' },
    { path: '/forgot-password', component: 'ForgotPassword', title: 'Forgot Password | Suleman Books' },
    { path: '/reset-password/[token]', component: 'ResetPassword', title: 'Reset Password | Suleman Books' },
    { path: '/admin', component: 'admin/Dashboard', title: 'Admin Dashboard | Suleman Books' },
    { path: '/admin/books', component: 'admin/ManageBooks', title: 'Manage Books | Admin' },
    { path: '/admin/orders', component: 'admin/ManageOrders', title: 'Manage Orders | Admin' },
    { path: '/admin/users', component: 'admin/ManageUsers', title: 'Manage Users | Admin' },
];

routes.forEach(route => {
    let routeDir = appDir;
    
    // Create folders for path
    if (route.path !== '/') {
        const parts = route.path.split('/').filter(Boolean);
        let currentPath = appDir;
        parts.forEach(part => {
            currentPath = path.join(currentPath, part);
            if (!fs.existsSync(currentPath)) {
                fs.mkdirSync(currentPath, { recursive: true });
            }
        });
        routeDir = currentPath;
    }

    const pagePath = path.join(routeDir, 'page.tsx');
    
    // We need to determine the layout wrapping.
    // In original app: MainLayout wrapped standard pages. AdminRootLayout wrapped admin pages.
    // Auth pages had no layout.
    // For Next.js, we can put layout logic inside the page wrapper, or use Next.js layouts.
    // Next.js `app/layout.tsx` is the root layout.
    // We can just import the layout and wrap the component!
    
    let wrapStart = '';
    let wrapEnd = '';
    let layoutImport = '';
    
    if (route.path.startsWith('/admin')) {
        layoutImport = `import AdminRootLayout from "@/Layout/AdminRootLayout";\n`;
        wrapStart = `<AdminRootLayout>`;
        wrapEnd = `</AdminRootLayout>`;
    } else if (['/login', '/register', '/forgot-password'].includes(route.path) || route.path.startsWith('/reset-password')) {
        // No layout wrapper
    } else {
        layoutImport = `import MainLayout from "@/Layout/MainLayout";\n`;
        wrapStart = `<MainLayout>`;
        wrapEnd = `</MainLayout>`;
    }

    const content = `import { Metadata } from "next";
import ${route.component.split('/').pop()} from "@/pages/${route.component}";
${layoutImport}

export const metadata: Metadata = {
  title: "${route.title}",
  description: "Suleman Books - Your trusted book store.",
};

export default function Page() {
  return (
    ${wrapStart ? wrapStart + '\n      <' + route.component.split('/').pop() + ' />\n    ' + wrapEnd : '<' + route.component.split('/').pop() + ' />'}
  );
}
`;

    fs.writeFileSync(pagePath, content, 'utf8');
    console.log(`Generated: ${pagePath}`);
});

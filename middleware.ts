import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check if it's an admin route
    if (pathname.startsWith('/admin')) {
        // Allow access to the login page
        if (pathname === '/admin') {
            return NextResponse.next();
        }

        const sessionCookie = request.cookies.get('session');

        if (!sessionCookie) {
            return NextResponse.redirect(new URL('/admin', request.url));
        }

        try {
            const secret = new TextEncoder().encode(
                process.env.JWT_SECRET || 'your-secret-key-change-in-production'
            );
            const { payload } = await jwtVerify(sessionCookie.value, secret);

            if (payload.email !== 'admin@rimavintage.com') {
                return NextResponse.redirect(new URL('/', request.url));
            }
        } catch (error) {
            return NextResponse.redirect(new URL('/admin', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/admin/:path*',
};

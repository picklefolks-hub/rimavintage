import { getSession } from '@/lib/session';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
    const session = await getSession();

    if (!session) {
        return NextResponse.json({ user: null });
    }

    // Get user details including name
    const user = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { id: true, email: true, name: true },
    });

    if (!user) {
        return NextResponse.json({ user: null });
    }

    return NextResponse.json({ user });
}

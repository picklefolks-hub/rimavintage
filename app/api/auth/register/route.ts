import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { sendEmail } from '@/lib/email';
import WelcomeEmail from '@/emails/welcome';

export async function POST(request: NextRequest) {
    try {
        const { email, password, name } = await request.json();

        // Check if user exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json(
                { error: 'User already exists' },
                { status: 400 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
            },
        });

        // Send welcome email
        try {
            await sendEmail({
                to: user.email,
                subject: 'Rima Vintage\'a Hoş Geldiniz!',
                react: WelcomeEmail({
                    userName: user.name,
                    userEmail: user.email
                })
            });
        } catch (emailError) {
            console.error('Failed to send welcome email:', emailError);
        }

        return NextResponse.json({
            id: user.id,
            email: user.email,
            name: user.name,
        });
    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Failed to register user' },
            { status: 500 }
        );
    }
}

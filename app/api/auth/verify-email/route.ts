import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db-config';
import User from '@/models/User';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const token = searchParams.get('token');

        if (!token) {
            return NextResponse.json(
                { error: 'Verification token is required' },
                { status: 400 }
            );
        }

        // Connect to database
        await connectDB();

        // Find user with this verification token
        const user = await User.findOne({ verificationToken: token });

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid or expired verification token' },
                { status: 400 }
            );
        }

        // Mark user as verified
        user.isVerified = true;
        user.verificationToken = undefined;
        await user.save();

        return NextResponse.json({
            message: 'Email verified successfully! You can now log in.',
        });
    } catch (error) {
        console.error('Email verification error:', error);
        return NextResponse.json(
            { error: 'Failed to verify email. Please try again.' },
            { status: 500 }
        );
    }
}

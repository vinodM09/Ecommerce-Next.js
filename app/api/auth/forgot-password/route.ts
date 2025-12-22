import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db-config';
import User from '@/models/User';
import { generateToken } from '@/lib/auth-utils';
import { sendPasswordResetEmail } from '@/lib/email-service';

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json(
                { error: 'Please provide an email address' },
                { status: 400 }
            );
        }

        // Connect to database
        await connectDB();

        // Find user
        const user = await User.findOne({ email: email.toLowerCase() });

        // Don't reveal if user exists or not for security
        if (!user) {
            return NextResponse.json({
                message: 'If an account with that email exists, a password reset link has been sent.',
            });
        }

        // Generate reset token (expires in 1 hour)
        const resetToken = generateToken();
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
        await user.save();

        // Send password reset email
        try {
            await sendPasswordResetEmail(user.email, user.name, resetToken);
        } catch (emailError) {
            console.error('Failed to send reset email:', emailError);
        }

        return NextResponse.json({
            message: 'If an account with that email exists, a password reset link has been sent.',
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        return NextResponse.json(
            { error: 'Failed to process request. Please try again.' },
            { status: 500 }
        );
    }
}

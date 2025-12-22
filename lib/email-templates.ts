export interface EmailTemplate {
  subject: string;
  html: string;
}

const baseStyles = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
    line-height: 1.6;
    color: #1f2937;
    background-color: #f3f4f6;
    margin: 0;
    padding: 0;
  }
  .container {
    max-width: 600px;
    margin: 40px auto;
    background: #ffffff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
  .header {
    background: linear-gradient(135deg, #8B9D3A 0%, #A8B85C 100%);
    padding: 40px 30px;
    text-align: center;
  }
  .logo-text {
    font-size: 42px;
    font-weight: 700;
    color: #BFFF00;
    margin: 0;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    letter-spacing: -1px;
  }
  .content {
    padding: 40px 30px;
  }
  .button {
    display: inline-block;
    padding: 14px 32px;
    background-color: #BFFF00;
    color: #0A0A0A;
    text-decoration: none;
    border-radius: 12px;
    font-weight: 600;
    margin: 20px 0;
    transition: background-color 0.2s;
  }
  .button:hover {
    background-color: #B4FF39;
  }
  .footer {
    background-color: #f9fafb;
    padding: 30px;
    text-align: center;
    font-size: 14px;
    color: #6b7280;
    border-top: 1px solid #e5e7eb;
  }
  .footer a {
    color: #9FE000;
    text-decoration: none;
  }
  h1 {
    color: #ffffff;
    margin: 20px 0 0 0;
    font-size: 28px;
  }
  h2 {
    color: #111827;
    font-size: 24px;
    margin: 0 0 20px 0;
  }
  p {
    margin: 16px 0;
    color: #4b5563;
  }
  .highlight {
    background-color: #f0fdf4;
    border-left: 4px solid #BFFF00;
    padding: 16px;
    margin: 20px 0;
    border-radius: 8px;
  }
  .code {
    background-color: #f3f4f6;
    padding: 2px 8px;
    border-radius: 4px;
    font-family: 'Courier New', monospace;
    color: #1f2937;
  }
`;

export function getVerificationEmailTemplate(
  name: string,
  verificationLink: string
): EmailTemplate {
  return {
    subject: "Verify Your Cartiqo Account",
    html: `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${baseStyles}</style>
</head>
<body>
<div class="container">
<div class="header">
<h1 class="logo-text">cartiqo</h1>
<h1>Welcome to Cartiqo</h1>
</div>
<div class="content">
<h2>Hello ${name},</h2>
<p>Thank you for creating an account with Cartiqo. We're excited to have you join our community of shoppers.</p>
<p>To complete your registration and start shopping, please verify your email address by clicking the button below:</p>
<div style="text-align: center;">
<a href="${verificationLink}" class="button">Verify Email Address</a>
</div>
<div class="highlight">
<p style="margin: 0;"><strong>Security Note:</strong> This link will expire in 24 hours. If you didn't create an account with Cartiqo, you can safely ignore this email.</p>
</div>
<p>If the button above doesn't work, copy and paste this link into your browser:</p>
<p class="code">${verificationLink}</p>
<p>Once verified, you'll have access to:</p>
<ul>
<li>Browse our complete product catalog</li>
<li>Personalized recommendations</li>
<li>Secure checkout process</li>
<li>Order tracking and history</li>
</ul>
<p>If you have any questions, feel free to reach out to our support team.</p>
<p>Best regards,<br><strong>The Cartiqo Team</strong></p>
</div>
<div class="footer">
<p>This email was sent by Cartiqo</p>
<p>&copy; ${new Date().getFullYear()} Cartiqo. All rights reserved.</p>
</div>
</div>
</body>
</html>`,
  };
}

export function getPasswordResetEmailTemplate(
  name: string,
  resetLink: string
): EmailTemplate {
  return {
    subject: "Reset Your Cartiqo Password",
    html: `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${baseStyles}</style>
</head>
<body>
<div class="container">
<div class="header">
<h1 class="logo-text">cartiqo</h1>
<h1>Password Reset Request</h1>
</div>
<div class="content">
<h2>Hello ${name},</h2>
<p>We received a request to reset the password for your Cartiqo account.</p>
<p>Click the button below to create a new password:</p>
<div style="text-align: center;">
<a href="${resetLink}" class="button">Reset Password</a>
</div>
<div class="highlight">
<p style="margin: 0;"><strong>Important:</strong> This password reset link will expire in 1 hour for security reasons. If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
</div>
<p>If the button above doesn't work, copy and paste this link into your browser:</p>
<p class="code">${resetLink}</p>
<p><strong>Security Tips:</strong></p>
<ul>
<li>Choose a strong, unique password</li>
<li>Don't share your password with anyone</li>
<li>Use a combination of letters, numbers, and symbols</li>
</ul>
<p>If you didn't request this password reset, someone may be trying to access your account. Please contact our support team immediately.</p>
<p>Best regards,<br><strong>The Cartiqo Team</strong></p>
</div>
<div class="footer">
<p>This email was sent by Cartiqo</p>
<p>&copy; ${new Date().getFullYear()} Cartiqo. All rights reserved.</p>
</div>
</div>
</body>
</html>`,
  };
}

export function getWelcomeEmailTemplate(name: string): EmailTemplate {
  return {
    subject: "Welcome to Cartiqo - Let's Get Started!",
    html: `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${baseStyles}</style>
</head>
<body>
<div class="container">
<div class="header">
<h1 class="logo-text">cartiqo</h1>
<h1>Welcome Aboard!</h1>
</div>
<div class="content">
<h2>Hello ${name},</h2>
<p>Your email has been successfully verified, and your Cartiqo account is now active!</p>
<p>We're thrilled to have you as part of our shopping community. Here's what you can do now:</p>
<div class="highlight">
<p style="margin: 0;"><strong>Get Started:</strong></p>
<ul style="margin: 10px 0 0 0;">
<li>Explore our product catalog</li>
<li>Check out personalized recommendations</li>
<li>Add items to your wishlist</li>
<li>Complete your first purchase</li>
</ul>
</div>
<div style="text-align: center;">
<a href="${process.env.NEXT_PUBLIC_BASE_URL || 'https://ecommerce-next-js-black.vercel.app'}" class="button">Start Shopping</a>
</div>
<p><strong>Need Help?</strong></p>
<p>Our support team is here to help you with any questions. Feel free to reach out anytime.</p>
<p>Happy shopping!</p>
<p>Best regards,<br><strong>The Cartiqo Team</strong></p>
</div>
<div class="footer">
<p>This email was sent by Cartiqo</p>
<p>&copy; ${new Date().getFullYear()} Cartiqo. All rights reserved.</p>
</div>
</div>
</body>
</html>`,
  };
}

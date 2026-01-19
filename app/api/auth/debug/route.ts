import { NextResponse } from 'next/server';

export async function GET() {
    const config = {
        AUTH_GOOGLE_ID: process.env.AUTH_GOOGLE_ID ? '✓ Set' : '✗ Missing',
        AUTH_GOOGLE_SECRET: process.env.AUTH_GOOGLE_SECRET ? '✓ Set' : '✗ Missing',
        AUTH_SECRET: process.env.AUTH_SECRET ? '✓ Set' : '✗ Missing',
        NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'Not set',
        AUTH_URL: process.env.AUTH_URL || 'Not set',
        NODE_ENV: process.env.NODE_ENV,
    };

    return NextResponse.json(config, { status: 200 });
}

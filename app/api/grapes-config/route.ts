import { NextResponse } from 'next/server';

export async function GET() {
  const config = {
    licenseKey: process.env.GRAPESJS_LICENSE_KEY || 'YOUR_LICENSE_KEY_OR_DEV',
    project: {
      type: 'web' as const,
      default: {
        pages: [
          {
            name: 'Home',
            component: '<h1>Welcome to my Next.js Editor</h1><p>Drag and drop items here!</p>',
          },
        ],
      },
    },
  };

  return NextResponse.json(config);
}
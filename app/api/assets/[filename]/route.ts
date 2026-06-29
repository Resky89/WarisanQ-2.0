import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;

  // Only allow male.png and female.png
  if (filename !== 'male.png' && filename !== 'female.png') {
    return new NextResponse('Not Found', { status: 404 });
  }

  const host = request.headers.get('host') || '';
  const referer = request.headers.get('referer');
  const secFetchSite = request.headers.get('sec-fetch-site');
  const secFetchMode = request.headers.get('sec-fetch-mode');
  const secFetchDest = request.headers.get('sec-fetch-dest');

  // 1. Direct browser navigation check
  if (secFetchMode === 'navigate' || secFetchDest === 'document') {
    return new NextResponse('Forbidden: Direct access not allowed', { status: 403 });
  }

  // 2. Same origin check via Sec-Fetch-Site
  if (secFetchSite && secFetchSite !== 'same-origin') {
    return new NextResponse('Forbidden: Cross-origin access blocked', { status: 403 });
  }

  // 3. Fallback/additional verification via Referer header
  if (referer) {
    try {
      const refererUrl = new URL(referer);
      // Allow local development ports and matching production host
      if (refererUrl.host !== host && !host.startsWith('localhost') && !refererUrl.host.startsWith('localhost')) {
        return new NextResponse('Forbidden: Referer header mismatch', { status: 403 });
      }
    } catch {
      return new NextResponse('Forbidden: Invalid referer', { status: 403 });
    }
  } else {
    // If both referer and sec-fetch are missing, block (like direct curl request)
    if (!secFetchSite) {
      return new NextResponse('Forbidden: Missing credentials', { status: 403 });
    }
  }

  const filePath = path.join(process.cwd(), 'private-assets', filename);

  if (!fs.existsSync(filePath)) {
    return new NextResponse('File Not Found on disk', { status: 404 });
  }

  const fileBuffer = fs.readFileSync(filePath);

  return new NextResponse(fileBuffer, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}

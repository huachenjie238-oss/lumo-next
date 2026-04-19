import { NextRequest, NextResponse } from 'next/server';

// POST /api/submit
// Body: { companyNumber: string, period: string, tags: TaggedItem[] }
// Returns: { confirmationNumber: string, submittedAt: string }
export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.companyNumber || !body.tags) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  // TODO: forward to backend API
  // const backendUrl = process.env.BACKEND_URL + '/submit';
  // const res = await fetch(backendUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  // return NextResponse.json(await res.json());

  // Stub response
  return NextResponse.json({
    confirmationNumber: 'CH-2024-98765',
    submittedAt: new Date().toISOString(),
    company: body.companyNumber,
    period: body.period ?? 'FY2024',
  });
}

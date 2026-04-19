import { NextRequest, NextResponse } from 'next/server';

// POST /api/validate
// Body: { tags: TaggedItem[] }
// Returns: { errors: ValidationError[], warnings: ValidationWarning[] }
export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.tags) {
    return NextResponse.json({ error: 'No tags provided' }, { status: 400 });
  }

  // TODO: forward to backend API
  // const backendUrl = process.env.BACKEND_URL + '/validate';
  // const res = await fetch(backendUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  // return NextResponse.json(await res.json());

  // Stub response
  return NextResponse.json({
    errors: [
      {
        type: 'calculation',
        concept: 'uk-gaap:ProfitLoss',
        message: 'Children sum to £142,300 · Parent shows £139,800 · Difference £2,500',
      },
    ],
    warnings: [
      {
        type: 'unchanged',
        concept: 'uk-gaap:Turnover',
        message: 'Value unchanged from 2023 · Please confirm this is correct',
      },
    ],
  });
}

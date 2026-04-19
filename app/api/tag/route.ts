import { NextRequest, NextResponse } from 'next/server';

// POST /api/tag
// Body: FormData with field "file" (xlsx/pdf/xbrl)
// Returns: { items: TaggedItem[], pending: TaggedItem[] }
export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file') as File | null;

  if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  // TODO: forward to backend API
  // const backendUrl = process.env.BACKEND_URL + '/tag';
  // const res = await fetch(backendUrl, { method: 'POST', body: formData });
  // return NextResponse.json(await res.json());

  // Stub response
  return NextResponse.json({
    items: [
      { concept: 'uk-gaap:Turnover',         value: 284000, confidence: 0.96, source: 'auto' },
      { concept: 'uk-gaap:CostOfSales',      value: 142300, confidence: 0.91, source: 'auto' },
      { concept: 'uk-gaap:AdminExpenses',    value: 38200,  confidence: 0.88, source: 'auto' },
      { concept: 'uk-gaap:AverageEmployees', value: 12,     confidence: 0.74, source: 'auto' },
    ],
    pending: [
      { lineItem: 'Other income', value: 12000, candidates: [
        { concept: 'uk-gaap:OtherOperatingIncome', confidence: 0.82 },
        { concept: 'uk-gaap:MiscellaneousIncome',  confidence: 0.71 },
      ]},
    ],
  });
}

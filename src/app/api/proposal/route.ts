import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { proposalSchema } from '@/lib/validation';
import { checkRateLimit, extractClientIp } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  if (!checkRateLimit(`proposal:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { success: false, error: 'Too many requests. Please wait a minute.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = proposalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const referenceId = `AO-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  console.info('[BEST Conseils][Proposal]', {
    referenceId,
    organization: parsed.data.organization,
    sector: parsed.data.sector,
    country: parsed.data.country,
    donor: parsed.data.donor,
  });

  return NextResponse.json(
    {
      success: true,
      referenceId,
    },
    { status: 200 }
  );
}

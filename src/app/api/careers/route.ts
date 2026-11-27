import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { careerSchema } from '@/lib/validation';
import { checkRateLimit, extractClientIp } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  if (!checkRateLimit(`careers:${ip}`, 8, 60_000)) {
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

  const parsed = careerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const referenceId = `RH-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  console.info('[BEST Conseils][Careers]', {
    referenceId,
    position: parsed.data.position,
    experienceYears: parsed.data.experienceYears,
  });

  return NextResponse.json(
    {
      success: true,
      referenceId,
    },
    { status: 200 }
  );
}

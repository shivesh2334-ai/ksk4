import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, service, message } = body;
    console.log('📩 Contact Enquiry:', { name, phone, email, service, message });
    // TODO: integrate Nodemailer / Resend / SMS gateway
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

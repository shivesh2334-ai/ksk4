import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, date, time, service, message } = body;
    console.log('📅 Booking:', { name, phone, email, date, time, service, message });
    // TODO: Google Calendar API / WhatsApp Business API integration
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

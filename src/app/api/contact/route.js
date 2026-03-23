import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, message } = body;

    // Validate
    if (!name || !phone || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Insert into DB
    const stmt = db.prepare('INSERT INTO inquiries (name, phone, message) VALUES (?, ?, ?)');
    stmt.run(name, phone, message);

    return NextResponse.json({ success: true, message: 'Inquiry saved successfully' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to save inquiry' }, { status: 500 });
  }
}

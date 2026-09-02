import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

async function saveToDatabase(filename, data) {
  const dbPath = path.join(process.cwd(), 'data');
  const filePath = path.join(dbPath, filename);

  try {
    await fs.mkdir(dbPath, { recursive: true });
    
    let currentData = [];
    try {
      const fileContent = await fs.readFile(filePath, 'utf8');
      currentData = JSON.parse(fileContent);
    } catch (error) {
      // File doesn't exist
    }

    currentData.push({
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      ...data
    });

    await fs.writeFile(filePath, JSON.stringify(currentData, null, 2));
    return true;
  } catch (error) {
    console.error(`Error saving to ${filename}:`, error);
    return false;
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    if (!body.firstName || !body.email || !body.service || !body.date) {
      return NextResponse.json(
        { error: 'Required fields missing for booking' },
        { status: 400 }
      );
    }

    const saved = await saveToDatabase('bookings.json', body);
    
    if (saved) {
      return NextResponse.json({ success: true, message: 'Booking confirmed successfully' });
    } else {
      return NextResponse.json({ error: 'Failed to save booking' }, { status: 500 });
    }

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

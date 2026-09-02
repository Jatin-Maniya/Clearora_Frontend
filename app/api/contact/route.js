import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

// Helper to ensure data directory exists and append to JSON array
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
      // File doesn't exist or is empty
    }

    currentData.push({
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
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
    
    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    const saved = await saveToDatabase('contacts.json', body);
    
    if (saved) {
      return NextResponse.json({ success: true, message: 'Message sent successfully' });
    } else {
      return NextResponse.json({ error: 'Failed to save message' }, { status: 500 });
    }

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

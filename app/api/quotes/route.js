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
    
    if (!body.name || !body.email || !body.service) {
      return NextResponse.json(
        { error: 'Name, email, and service are required' },
        { status: 400 }
      );
    }

    const saved = await saveToDatabase('quotes.json', body);
    
    if (saved) {
      return NextResponse.json({ success: true, message: 'Quote requested successfully' });
    } else {
      return NextResponse.json({ error: 'Failed to save quote request' }, { status: 500 });
    }

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {

try {


const body = await req.json();

const filePath = path.join(process.cwd(), 'src', 'data', 'feedback.json');

// Ensure file exists
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify([]));
}

// Read existing data
const fileData = fs.readFileSync(filePath, 'utf8');
const feedback = JSON.parse(fileData || '[]');

// Add new feedback
feedback.push({
  rating: body.rating,
  comment: body.comment,
  time: new Date().toISOString()
});

// Save file
fs.writeFileSync(filePath, JSON.stringify(feedback, null, 2));

return NextResponse.json({ success: true });


} catch (error) {


console.error("Feedback save error:", error);

return NextResponse.json(
  { success: false },
  { status: 500 }
);


}

}

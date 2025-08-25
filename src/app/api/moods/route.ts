import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST → create a new journal entry
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, title, body: content, tags, mood, entryDate, isPrivate } = body;

    const newEntry = await prisma.journalEntry.create({
      data: {
        userId,
        title,
        body: content,
        tags,
        mood,
        entryDate: new Date(entryDate),
        isPrivate: isPrivate ?? true,
      },
    });

    return NextResponse.json(newEntry, { status: 201 });
  } catch (error) {
    console.error("Error creating journal entry:", error);
    return NextResponse.json({ error: "Failed to create entry" }, { status: 500 });
  }
}

// GET → fetch all journal entries
export async function GET() {
  try {
    const entries = await prisma.journalEntry.findMany({
      orderBy: { entryDate: "desc" },
      include: {
        user: {
          select: { id: true, fullName: true, email: true },
        },
      },
    });

    return NextResponse.json(entries, { status: 200 });
  } catch (error) {
    console.error("Error fetching journal entries:", error);
    return NextResponse.json({ error: "Failed to fetch entries" }, { status: 500 });
  }
}

import { Language, QuranClient, VerseKey } from "@quranjs/api";
import { NextRequest, NextResponse } from "next/server";

// Initialize the client
const client = new QuranClient({
    clientId: process.env.QURAN_CLIENT_ID!,
    clientSecret: process.env.QURAN_CLIENT_SECRET!,
    defaults: {
        language: Language.ARABIC,
    },
});

export async function GET(req: NextRequest) {
    const verseKey = req.nextUrl.searchParams.get("verse") as VerseKey;

    let verse = null;
    try {
        verse = await client.verses.findByKey(verseKey, {
            fields: { textUthmani: true }
        });
    } catch (e) {
        console.log(e)
    }

    return NextResponse.json(verse);
};

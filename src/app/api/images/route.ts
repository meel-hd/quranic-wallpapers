import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const keyword = req.nextUrl.searchParams.get("keyword");

    try {
        const res = await axios.get(
            `https://api.unsplash.com/search/photos?query=${keyword}&orientation=landscape`,
            {
                headers: {
                    Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
                },
            }
        );

        const results = res.data.results || [];
        // @ts-expect-error Ignore
        const imageUrls = results.map(img => img.urls?.raw).filter(Boolean);

        return NextResponse.json(JSON.stringify(imageUrls));
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: "Failed to fetch images" }, { status: 500 });
    }
}

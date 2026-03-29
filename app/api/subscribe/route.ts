import { NextRequest, NextResponse } from "next/server";

const GAS_URL = process.env.GOOGLE_APPS_SCRIPT_URL!;

export async function POST(req: NextRequest) {
    try {
        const { email } = await req.json();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
        }

        // Forward to Google Apps Script using form-encoded body (required for e.parameter)
        const gasRes = await fetch(GAS_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                email,
                timestamp: new Date().toISOString(),
                notifyEmail: process.env.COMPANY_MAIL ?? "",
            }).toString(),
        });

        if (!gasRes.ok) {
            const text = await gasRes.text();
            console.error("GAS error:", text);
            return NextResponse.json({ error: "Failed to process subscription." }, { status: 500 });
        }

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (err) {
        console.error("Subscribe error:", err);
        return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
    }
}

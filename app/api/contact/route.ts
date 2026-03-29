import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("Contact form submission:", body);
    
    // In a real app, send email or push to CRM
    return NextResponse.json({ success: true, message: "Thank you. Your request is being processed by our operations center." });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error processing request." }, { status: 400 });
  }
}

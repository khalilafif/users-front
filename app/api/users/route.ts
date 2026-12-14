import { NextResponse } from "next/server";

const BACKEND_URL = typeof window === 'undefined' 
  ? process.env.INTERNAL_API_URL // Côté serveur (Docker)
  : process.env.NEXT_PUBLIC_API_URL; // Côté client (Navigateur)
// GET users
export async function GET() {
  try {
    console.log('BACKEND_URL', BACKEND_URL)
    const response = await fetch(`${BACKEND_URL}/users`, {
      cache: "no-store",
    });
    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch(error) {
    return NextResponse.json(
      { message: "Backend unavailable" },
      { status: 503 }
    );
  }
}

// POST user
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await fetch(`${BACKEND_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { message: "Backend unavailable" },
      { status: 503 }
    );
  }
}

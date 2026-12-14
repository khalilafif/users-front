import { NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL!;

type Context = {
  params: Promise<{ id: string }>;
};

// PUT user
export async function PUT(
  request: Request,
  context: Context
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const response = await fetch(
      `${BACKEND_URL}/users/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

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

// DELETE user
export async function DELETE(
  request: Request,
  context: Context
) {
  try {
    const { id } = await context.params;

    const response = await fetch(
      `${BACKEND_URL}/users/${id}`,
      {
        method: "DELETE",
      }
    );

    if (response.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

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

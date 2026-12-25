import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { registerUserSchema } from "@/utils/definitions";
import { isDev } from "@/utils/func";
import { db } from "@/prisma/db";
import { createSession } from "@/utils/sessions";

export async function POST(req: NextRequest) {
  let body: unknown;

  try {
    const payload = await req.json();
    body = payload.data
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const parsed = registerUserSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Validation failed",
        error: parsed.error.issues,
      },
      { status: 400 },
    );
  }

  try {
    const { fullname, username, email, password } = parsed.data;

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await db.orm.public.User.create({
      fullname,
      username,
      email,
      passwordHash,
    });

    await createSession(user?.id);

    return NextResponse.json(
      {
        success: true,
        message: 'Signup successful',
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          fullname: user.fullname,
          createdAt: user.createdAt,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    const { sqlState, constraint } = error as {
      sqlState?: string;
      constraint?: string;
    };

    if (sqlState === "23505") {
      const field = constraint?.includes("email")
        ? "email"
        : constraint?.includes("username")
          ? "username"
          : null;

      const messages = {
        email: "This email is already registered",
        username: "This username is already taken",
      };

      return NextResponse.json(
        {
          success: false,
          field,
          message: field
            ? messages[field]
            : "Email or username is already taken",
        },
        { status: 409 },
      );
    }

    if (isDev()) {
      console.error(error);
    }

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}

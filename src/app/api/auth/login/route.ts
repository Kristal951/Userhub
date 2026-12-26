import { db } from "@/prisma/db";
import { loginSchema } from "@/utils/definitions";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { isDev } from "@/utils/func";
import { createSession } from "@/utils/sessions";

export async function POST(req: NextRequest) {
  let body: unknown;
  const dummyHash = bcrypt.hash("dummy-password-for-timing", 12);

  try {
    const payload = await req.json();
    body = payload.data;
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request body.",
      },
      {
        status: 400,
      },
    );
  }

  try {
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          error: parsed.error.issues,
        },
        {
          status: 400,
        },
      );
    }

    const { email, password, rememberMe } = parsed.data;

    const user = await db.orm.public.User.where({ email: email })
      .select(
        "id",
        "fullname",
        "email",
        "username",
        "phone",
        "bio",
        "passwordHash",
        "createdAt",
      )
      .first();

    const matches = await bcrypt.compare(
      password,
      user?.passwordHash ?? (await dummyHash),
    );

    if (!user || !matches) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Credentials",
        },
        {
          status: 401,
        },
      );
    }

    await createSession(user.id, rememberMe);

    const safeUser = {
      id: user.id,
      fullname: user.fullname,
      username: user.username,
      email: user.email,
      phone: user.phone,
      bio: user.bio,
      createdAt: user.createdAt,
    };

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: safeUser,
    });
  } catch (error) {
    if (isDev()) console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      {
        status: 500,
      },
    );
  }
}

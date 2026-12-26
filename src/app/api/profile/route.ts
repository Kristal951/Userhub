import { db } from "@/prisma/db";
import { editProfileSchema } from "@/utils/definitions";
import { getSessionUserId } from "@/utils/sessions";
import { isDev, normalizePhone } from "@/utils/func";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
  let body: unknown;

  try {
    const payload = await req.json();
    body = payload.data;

    console.log(body, 'bod')
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request body.",
      },
      { status: 400 },
    );
  }

  const userId = await getSessionUserId();

  if (!userId) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      { status: 401 },
    );
  }

  try {
    const parsed = editProfileSchema.safeParse(body);

    if (!parsed.success) {
      console.log(parsed.error.issues);
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          error: parsed.error.issues,
        },
        { status: 400 },
      );
    }

    const { fullname, username, phone, bio } = parsed.data;
    const phoneNumber = normalizePhone(parsed.data.phone ?? "");

    if (username !== undefined) {
      const existingUser = await db.orm.public.User.where({ username })
        .select("id")
        .first();

      if (existingUser && existingUser.id !== userId) {
        return NextResponse.json(
          {
            success: false,
            message: "Username is already taken.",
          },
          { status: 409 },
        );
      }
    }

    await db.orm.public.User.where({
      id: userId,
    }).updateAll({
      ...(fullname !== undefined && { fullname }),
      ...(username !== undefined && { username }),
      ...(phone !== undefined && { phone: phoneNumber }),
      ...(bio !== undefined && { bio }),
    });

    const user = await db.orm.public.User.whereUnique({ id: userId })
      .select(
        "id",
        "fullname",
        "username",
        "email",
        "phone",
        "bio",
        "createdAt",
      )
      .first();

    return NextResponse.json(
      {
        success: true,
        message: "Profile updated successfully.",
        user,
      },
      { status: 200 },
    );
  } catch (error) {
    if (isDev()) console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 },
    );
  }
}

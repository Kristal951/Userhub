import { db } from "@/prisma/db";
import { changePasswordSchema } from "@/utils/definitions";
import { deleteSession, getSessionUserId } from "@/utils/sessions";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { isDev } from "@/utils/func";

export async function PATCH(req: NextRequest) {
  let body: unknown;
  const dummyHash = bcrypt.hash("dummy-password-for-timing", 12);

  try {
    const payload = await req.json();
    body = payload.data;
  } catch (error) {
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

  const userId = await getSessionUserId();

  if (!userId) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      {
        status: 401,
      },
    );
  }

  try {
    const parsed = changePasswordSchema.safeParse(body);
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

    const { currentPassword, newPassword, confirmNewPassword } = parsed.data;

    const user = await db.orm.public.User.whereUnique({ id: userId })
      .select("passwordHash")
      .first();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    const matches = await bcrypt.compare(
      currentPassword,
      user.passwordHash ?? (await dummyHash),
    );

    if (!matches) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Password",
        },
        {
          status: 401,
        },
      );
    }

    if (newPassword !== confirmNewPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "New passwords do not match",
        },
        {
          status: 400,
        },
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await db.orm.public.User.where({
      id: userId,
    }).updateAll({ passwordHash: hashedPassword });

    await deleteSession();

    return NextResponse.json(
      {
        success: true,
        message: "Password updated successfully.",
      },
      {
        status: 200,
      },
    );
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

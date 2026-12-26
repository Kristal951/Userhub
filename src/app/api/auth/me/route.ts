import { db } from "@/prisma/db";
import { isDev } from "@/utils/func";
import { getSessionUserId } from "@/utils/sessions";
import { NextResponse } from "next/server";

export async function GET() {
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
    const user = await db.orm.public.User.whereUnique({ id: userId })
      .select(
        "id",
        "email",
        "fullname",
        "username",
        "phone",
        "bio",
        "createdAt",
      )
      .first();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid user Id",
        },
        {
          status: 401,
        },
      );
    }

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    if (isDev()) {
      console.log(error);
    }

    return NextResponse.json({
      status: 500,
      message: "Internal server error.",
    });
  }
}

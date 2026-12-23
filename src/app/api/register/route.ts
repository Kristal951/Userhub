import { registerUserSchema } from "@/utils/definitions";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { isDev } from "@/utils/func";

export async function POST(req: NextRequest, res: NextResponse) {
  const parsed = registerUserSchema.safeParse(req.body);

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

  try {
    const { fullname, username, email, password, confirmPassword } =
      parsed.data;

    const hashedPassword = await bcrypt.hash(password, 12);
    
  } catch (error) {
    if (isDev()) {
      console.log(error);
    }

    return NextResponse.json({
      success: false,
      message: "Server error",
    });
  }
}

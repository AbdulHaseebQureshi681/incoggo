import { NextResponse } from "next/server";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export async function GET(req) {
  try {
    const username = req.nextUrl.searchParams.get("username");

    if (!username || username.trim().length < 3) {
      return NextResponse.json({ available: false, error: "Username must be at least 3 characters" }, { status: 400 });
    }

    await connectDb();

    // Check if any OTHER user already has this username
    // Optionally exclude the current user's email so their own username doesn't count
    const email = req.nextUrl.searchParams.get("email");
    const query = { username: username.trim() };
    if (email) {
      query.email = { $ne: email };
    }

    const existing = await User.findOne(query).lean();

    return NextResponse.json({ available: !existing });
  } catch (error) {
    console.error("Error checking username:", error);
    return NextResponse.json({ available: false, error: "Server error" }, { status: 500 });
  }
}

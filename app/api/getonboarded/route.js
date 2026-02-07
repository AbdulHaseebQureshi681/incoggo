import {NextResponse} from "next/server";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export const runtime = "nodejs";

export async function GET(req) {
    try {
        const email = req.nextUrl.searchParams.get('email');
        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }
        await connectDb();
        const user = await User.findOne({ email }).lean();
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        const onboarded = user.isOnboarded || false;
        return NextResponse.json({ onboarded }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const email = req.nextUrl.searchParams.get('email');
        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }
        await connectDb();
        const user = await User.findOneAndUpdate(
            { email },
            { isOnboarded: true },
            { new: true }
        ).lean();
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        return NextResponse.json({ message: "User marked as onboarded", onboarded: true }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
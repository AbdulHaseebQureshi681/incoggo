import Contact from "@/models/Contact";
import { NextResponse } from "next/server";
import connectDb from "@/db/connectDb";

export async function POST(req) {
    try {
        const { firstName, lastName, email, subject, message } = await req.json();

        if (!firstName || !lastName || !email || !subject || !message) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: "Invalid email address" },
                { status: 400 }
            );
        }

        await connectDb();

        const newContact = await Contact.create({
            firstName,
            lastName,
            email,
            subject,
            message,
        });

        return NextResponse.json(
            { message: "Message sent successfully!", contact: newContact },
            { status: 201 }
        );
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { error: "Failed to send message. Please try again." },
            { status: 500 }
        );
    }
}

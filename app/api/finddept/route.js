import {NextResponse} from "next/server";
import connectDb from "@/db/connectDb";
import mongoose from "mongoose";

export const runtime = 'nodejs';

export async function GET(req) {
    try {
        await connectDb();
        const Email = req.nextUrl.searchParams.get('email');
        
        if (!Email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }
        
        const RollNo = Email.split('@')[0];
        const collection = mongoose.connection.db.collection('challan_info');
        const result = await collection.findOne({
            RollNo
        });
        
        if (!result) {
            return NextResponse.json({ error: 'No data found' }, { status: 404 });
        }
        
        const dept = result.ClassID;
        return NextResponse.json({ dept }, { status: 200 });
    } catch (error) {
        console.error("Error fetching department:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

import connectDb from "@/db/connectDb";
import mongoose from "mongoose";
import Comment from "@/models/Comments";
import { NextResponse } from "next/server";

export const GET = async (req, { params }) => {
    try {
        await connectDb();
        const { postid } = await params || {};
        if (!postid) {
            return NextResponse.json({ error: "postid is required" }, { status: 400 });
        }
        if (!mongoose.Types.ObjectId.isValid(postid)) {
            return NextResponse.json({ error: "Invalid postid" }, { status: 400 });
        }
        const comments = await Comment
        .find({ post: postid, isDeleted: false })
        .populate('user', 'username name profileImage image') // whichever you use
        .populate('parent', '_id comId')
        .lean();
      
        const length = comments.length;

        return NextResponse.json({ commentsLength: length }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}


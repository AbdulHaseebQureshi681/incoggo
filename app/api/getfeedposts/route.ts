import { NextResponse } from "next/server";
import connectDb from "@/db/connectDb";
import Post from "@/models/Post";

export const GET = async (request: Request) => {
    try{
        const db = await connectDb();
            const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '') || 10;
        const skip = parseInt(searchParams.get('skip') || '') || 0;

        // Calculate "hotness" score based on likes, comments, and recency
        const posts = await Post.aggregate([
            {
                $lookup: {
                    from: 'users',
                    localField: 'user',
                    foreignField: '_id',
                    as: 'userDetails'
                }
            },
            { $unwind: '$userDetails' },
            {
                $addFields: {
                    // Calculate time decay (newer posts get higher scores)
                    daysSincePost: {
                        $divide: [
                            { $subtract: [new Date(), '$createdAt'] },
                            1000 * 60 * 60 * 24 // Convert to days
                        ]
                    },
                    // Calculate engagement score
                    likesCount: { $size: { $ifNull: ['$likes', []] } },
                    commentsCount: { $size: { $ifNull: ['$comments', []] } },
                }
            },
            {
                $addFields: {
                    // Hot score formula: (likes * 2 + comments * 3) / (days + 2)^1.5
                    // This gives more weight to recent posts and engagement
                    hotScore: {
                        $divide: [
                            {
                                $add: [
                                    { $multiply: ['$likesCount', 2] },
                                    { $multiply: ['$commentsCount', 3] }
                                ]
                            },
                            {
                                $pow: [
                                    { $add: ['$daysSincePost', 2] },
                                    1.5
                                ]
                            }
                        ]
                    },
                    // Recency score: inverse of days
                    recencyScore: {
                        $divide: [
                            1,
                            { $add: ['$daysSincePost', 1] }
                        ]
                    }
                }
            },
            {
                $addFields: {
                    // Combined score: 70% hot score + 30% recency score
                    finalScore: {
                        $add: [
                            { $multiply: ['$hotScore', 0.7] },
                            { $multiply: ['$recencyScore', 0.3] }
                        ]
                    }
                }
            },
            // Sort by final score (hot + recent)
            { $sort: { finalScore: -1 } },
            { $skip: skip },
            { $limit: limit },
            {
                $project: {
                    content: 1,
                    image: 1,
                    video: 1,
                    likes: 1,
                    comments: 1,
                    createdAt: 1,
                    likesCount: 1,
                    commentsCount: 1,
                    hotScore: 1,
                    finalScore: 1,
                    'userDetails.name': 1,
                    'userDetails.email': 1,
                    'userDetails.image': 1,
                    'userDetails._id': 1
                }
            }
        ]);

    return NextResponse.json({ posts, hasMore : posts.length === limit }, { status: 200 });


    }catch(error){
        console.error("Error fetching feed posts:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
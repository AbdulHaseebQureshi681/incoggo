import { getServerSession } from "next-auth/next";
import { NextResponse } from "next/server";
import { StreamChat } from "stream-chat";
import { authOptions } from "@/lib/auth";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export async function POST(request) {
    try {
    const session = await getServerSession(authOptions);

        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { channelType = "messaging", channelId, channelName, members = [], channelData = {} } =
            await request.json();

        const chatClient = StreamChat.getInstance(
            process.env.STREAM_KEY,
            process.env.STREAM_SECRET
        );

        // Ensure members is array of strings (user ids)
        const memberIds = Array.isArray(members) ? members.filter(id => typeof id === "string") : [];
        const userId = session.user.id || session.user.uid || session.user._id;
        if (!userId || typeof userId !== "string") {
            return NextResponse.json({ error: "Invalid session user id" }, { status: 400 });
        }

        const allMembers = Array.from(new Set([userId, ...memberIds]));

        // Read the LATEST username from the database, not the (possibly stale) session
        await connectDb();
        const dbUser = await User.findById(userId);
        const displayName = dbUser?.username || dbUser?.name || session.user.name || userId;

        // Upsert the user in Stream Chat with the latest DB username
        await chatClient.upsertUser({ id: userId, name: displayName, image: dbUser?.profileImage || "" });

        // Create the channel with proper configuration for messaging type
        const channel = chatClient.channel(channelType, channelId, {
            name: channelName,
            created_by_id: userId,
            members: allMembers,
            ...channelData,
        });

        // Use watch() to create or join the channel
        // If channel doesn't exist: creates it with the members listed above
        // If channel exists: watches it (server-side client has permission)
        await channel.watch();
        
        // Always add members — ensures user is added even if channel already existed
        // Server-side client can addMembers without permission issues
        await channel.addMembers(allMembers);

        return NextResponse.json({
            success: true,
            channelId: channel.id,
            channelType,
            message: "Channel created successfully",
        });
    } catch (error) {
        console.error("Error creating channel:", error);
        return NextResponse.json(
            {
                error: "Failed to create channel",
                details: error?.message ?? String(error),
            },
            { status: 500 }
        );
    }
}

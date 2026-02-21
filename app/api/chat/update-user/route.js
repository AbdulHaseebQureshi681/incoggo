import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { StreamChat } from "stream-chat";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    await connectDb();
    const currentUser = await User.findOne({ email: session.user.email });

    if (!currentUser) {
      return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });
    }

    const chatClient = StreamChat.getInstance(
      process.env.STREAM_KEY,
      process.env.STREAM_SECRET
    );

    const streamUser = {
      id: currentUser._id.toString(),
      name: currentUser.username || currentUser.name || currentUser.email.split("@")[0],
      image: currentUser.profileImage || "",
      role: "admin",
    };

    await chatClient.upsertUser(streamUser);
    console.log("Stream Chat user upserted:", streamUser);

    return new Response(JSON.stringify({ success: true, user: streamUser }), { status: 200 });
  } catch (err) {
    console.error("Error updating Stream Chat user:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}

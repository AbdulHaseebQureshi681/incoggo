import GitHubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
import User from "@/models/User"
import connectDb from "@/db/connectDb"
import { StreamChat } from "stream-chat"

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      }
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" }, // Explicitly define strategy
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      try {
        await connectDb(); // Always connect first

        const emailDomain = user.email.split("@")[1];
        if (emailDomain !== "students.au.edu.pk") {
          return false;
        }

        let currentUser = await User.findOne({ email: user.email });
        
        if (!currentUser) {
          currentUser = await User.create({
            email: user.email,
            username: user.email.split("@")[0],
          });
        }

        // Initialize Stream Chat
        const chatClient = StreamChat.getInstance(process.env.STREAM_KEY, process.env.STREAM_SECRET);
        const token = chatClient.createToken(currentUser._id.toString());
        
        // Mutate the user object to pass data to the JWT callback
        user.streamChatToken = token;
        user.uid = currentUser._id.toString();
        
        return true; 
      } catch (err) {
        console.error("signIn callback error:", err);
        return false;
      }
    },

    async jwt({ token, user, trigger, session }) {
      // 'user' is only available on the very first sign-in execution
      if (user) {
        token.streamChatToken = user.streamChatToken;
        token.uid = user.uid;
      }

      // Handle manual updates (e.g., from the Onboarding page)
      if (trigger === "update" && session) {
        await connectDb();
        const updatedUser = await User.findOne({ email: token.email });
        if (updatedUser) {
          token.name = updatedUser.username;
          token.picture = updatedUser.profileImage;
        }
      }
      return token;
    },

    async session({ session, token }) {
      // Fast path: use the data already in the JWT token
      if (session.user) {
        session.user.id = token.uid;
        session.user._id = token.uid;
        session.user.streamChatToken = token.streamChatToken;
      }

      // Optional: If you need fresh DB data every page load, keep this.
      // Otherwise, removing this makes your app significantly faster.
      await connectDb();
      const currentUser = await User.findOne({ email: session.user.email });
      if (currentUser) {
        session.user.username = currentUser.username;
        session.user.profileImage = currentUser.profileImage;
        session.user.bio = currentUser.bio;
      }

      return session;
    }
  }
};
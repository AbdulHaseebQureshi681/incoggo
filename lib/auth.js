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
      },
      httpOptions: {
        timeout: 30000,
      }
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      await connectDb()
      try {
        const emailDomain = user.email.split("@")[1];
        if(emailDomain !== "students.au.edu.pk"){
          console.log("Unauthorized email domain:", emailDomain);
          return false
        }
        let currentUser = await User.findOne({ email: user.email })
        if (!currentUser) {
          const newUser = await User.create({
            email: user.email,
            username: user.email.split("@")[0],
          })
          currentUser = newUser
        }

        // Only generate the Stream Chat token here — do NOT create/upsert the
        // Stream user yet. The Stream user will be created after onboarding
        // when the real username is set.
        const chatClient = StreamChat.getInstance(process.env.STREAM_KEY, process.env.STREAM_SECRET);
        const token = chatClient.createToken(currentUser._id.toString());
        user.streamChatToken = token;
        user._id = currentUser._id.toString();
        console.log("signIn callback: user after modification", user);
        return true
      } catch (err) {
        console.error("signIn callback error:", err)
        return false
      }
    },
    async jwt({ token, user, trigger, session: updateData }) {
      if (user) {
        token.streamChatToken = user.streamChatToken;
        token.uid = user._id;
      }

      // When update() is called from the client, refresh token from DB
      if (trigger === "update") {
        await connectDb();
        const currentUser = await User.findOne({ email: token.email });
        if (currentUser) {
          token.name = currentUser.username || currentUser.name || token.name;
          token.picture = currentUser.profileImage || token.picture;
        }
      }

      console.log("jwt callback: token after modification", token);
      return token;
    },
    async session({ session, token }) {
      await connectDb()
      session.user._id = token.uid;
      session.user.id = token.uid;
      const currentUser = await User.findOne({ email: session.user.email })

      if (currentUser) {
        session.user.name = currentUser.username || currentUser.name || session.user.name
        session.user.username = currentUser.username || currentUser.name
        session.user.profileImage = currentUser.profileImage
        session.user.bannerImage = currentUser.bannerImage
        session.user.bio = currentUser.bio
        session.user.image = currentUser.profileImage || session.user.image
      }
      session.user.streamChatToken = token.streamChatToken || null;
      console.log("session callback: session after modification", session);
      return session
    },
    async updateUser({ user, session }) {
      await connectDb()
      const currentUser = await User.findOne({ email: session.user.email })

      if (currentUser) {
        currentUser.name = user.username
        currentUser.email = user.email
        currentUser.username = user.username
        currentUser.profileImage = user.profileImage
        currentUser.bannerImage = user.bannerImage
        currentUser.bio = user.bio
        await currentUser.save()
      }
    }
  }
};

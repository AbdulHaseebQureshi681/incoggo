import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id?: string
      _id?: string
      username?: string
      profileImage?: string
      bannerImage?: string
      bio?: string
      streamChatToken?: string
    } & DefaultSession["user"]
  }

  interface User {
    id?: string
    _id?: string
    username?: string
    profileImage?: string
    bannerImage?: string
    bio?: string
    streamChatToken?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    uid?: string
    streamChatToken?: string
  }
}

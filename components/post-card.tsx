"use client"
import { use, useEffect, useState } from "react"
import { Heart, MessageCircle, Share2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { useSession } from "next-auth/react"
import { useAuthStore } from "@/store/dashboardHandler"
import { useCommentsStore } from "@/store/commentsHandler"
import { useRouter } from "next/navigation"
interface PostCardProps {
  author: {
    name: string
    handle: string
    avatar?: string
  }
  postId: string
  content: string
  image?: string
  video?: string
  timestamp: string
  initialLikes?: number
  initialComments?: number
  likedBy?: string[]
}

export function PostCard({ 
  author, 
  content, 
  image, 
  video, 
  timestamp, 
  initialLikes = 0, 
  initialComments = 0, 
  postId,
  likedBy = []
}: PostCardProps) {
  const { data: session } = useSession()
  const { incrementLike, decrementLike } = useAuthStore()
  const { getCommentsLength, commentsLengthByPostId } = useCommentsStore()
  // Get comment count for THIS specific post from the map
  const comments = commentsLengthByPostId[postId] ?? initialComments
  // const { getComments , comments } = useCommentsStore()
  
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [isLiking, setIsLiking] = useState(false)
  
  useEffect(() => {
    getCommentsLength(postId)
  }, [postId])

  // Check if current user has already liked this post
  useEffect(() => {
    if (session?.user && likedBy) {
      const userId = (session.user as any)?._id || (session.user as any)?.id
      setIsLiked(likedBy.includes(userId))
    }
  }, [session, likedBy])

  const handleLike = async () => {
    if (!session) {
      alert('Please login to like posts')
      return
    }

    if (isLiking) return // Prevent double-clicking

    setIsLiking(true)

    try {
      // Optimistic update
      const newIsLiked = !isLiked
      setIsLiked(newIsLiked)
      setLikes(newIsLiked ? likes + 1 : likes - 1)

      // Call appropriate API based on current like status
      if (isLiked) {
        // User is unliking the post
        await decrementLike(postId, session)
      } else {
        // User is liking the post
        await incrementLike(postId, session)
      }
    } catch (error) {
      // Revert on error
      setIsLiked(isLiked)
      setLikes(likes)
      console.error('Failed to toggle like:', error)
    } finally {
      setIsLiking(false)
    }
  }

  const router = useRouter()
  const handlePostClick = () => {
    router.push(`/posts/${postId}`)

    
  }

  return (
    <Card className="max-w-md mx-auto overflow-hidden border">
      {/* Header */}
      <span className="cursor-pointer" onClick={handlePostClick}>
        <div className="flex items-center gap-3 p-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={author.avatar || "/placeholder.svg"} alt={author.name} />
            <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold">{author.name}</p>
            {/* <p className="text-sm">@{author.handle}</p> */}
          </div>
          <span className="text-xs">{timestamp}</span>
        </div>

        {/* Content */}
        <div className="px-4 pb-4">
          <p className="leading-relaxed">{content}</p>
        </div>

        {/* Media - Video or Image */}
        {video ? (
          <div className="relative w-full aspect-video bg-black/20">
            <video 
              controls 
              className="w-full h-full object-contain"
              preload="metadata"
              onClick={(e) => e.stopPropagation()}
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ) : image ? (
          <div className="relative h-64 w-full overflow-hidden">
            <img src={image} alt="Post media" className="h-full w-full object-cover" />
          </div>
        ) : null}
      </span>

      {/* Actions */}
      <div className="flex items-center justify-between border-t border-slate-700 px-4 py-3">
        {/* Like Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          disabled={isLiking}
          className={`flex items-center gap-2 transition-colors ${
            isLiked 
              ? 'text-red-500 hover:text-red-600 hover:bg-red-500/10' 
              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
          }`}
          aria-label={isLiked ? 'Unlike this post' : 'Like this post'}
        >
          <Heart
            className={`h-5 w-5 transition-all ${isLiking ? 'scale-125' : 'scale-100'}`}
            fill={isLiked ? "currentColor" : "none"}
          />
          <span className="text-xs font-medium">{likes}</span>
        </Button>

        {/* Comment Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePostClick}
          className="  text-slate-400 hover:text-slate-100 hover:bg-slate-800"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs font-medium">{comments}</span>
        </Button>

        {/* Share Button */}
        {/* <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
        >
          <Share2 className="h-5 w-5" />
          <span className="text-xs font-medium">Share</span>
        </Button> */}
      </div>
    </Card>
  )
}

"use client"
import { useState } from "react"
import { Heart, MessageCircle, Share2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

interface PostCardProps {
  author: {
    name: string
    handle: string
    avatar?: string
  }
  content: string
  image?: string
  video?: string
  timestamp: string
  initialLikes?: number
  initialComments?: number
}

export function PostCard({ author, content, image, video, timestamp, initialLikes = 0, initialComments = 0 }: PostCardProps) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [comments, setComments] = useState(initialComments)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  return (
    <Card className="max-w-md mx-auto overflow-hidden border">
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <Avatar className="h-10 w-10">
          <AvatarImage src={author.avatar || "/placeholder.svg"} alt={author.name} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{author.name}</p>
          <p className="text-sm">@{author.handle}</p>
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

      {/* Actions */}
      <div className="flex items-center justify-between border-t border-slate-700 px-4 py-3">
        {/* Like Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
        >
          <Heart
            className="h-5 w-5"
            fill={isLiked ? "currentColor" : "none"}
            color={isLiked ? "#e5e7eb" : "currentColor"}
          />
          <span className="text-xs font-medium">{likes}</span>
        </Button>

        {/* Comment Button */}
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs font-medium">{comments}</span>
        </Button>

        {/* Share Button */}
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
        >
          <Share2 className="h-5 w-5" />
          <span className="text-xs font-medium">Share</span>
        </Button>
      </div>
    </Card>
  )
}

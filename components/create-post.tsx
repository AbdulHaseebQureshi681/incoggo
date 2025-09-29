"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ImageIcon, SmileIcon, MapPinIcon, UsersIcon, VideoIcon, CalendarIcon } from "lucide-react"

export function CreatePost() {
  const [postText, setPostText] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)

  const handlePost = () => {
    if (postText.trim()) {
      console.log("Posting:", postText)
      setPostText("")
      setIsExpanded(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Avatar className="w-12 h-12 ring-2 ring-primary/20 ring-offset-2 ring-offset-background">
              <AvatarImage src="/diverse-user-avatars.png" alt="User" />
              <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground font-bold text-lg">
                JD
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <Textarea
                placeholder="What's happening?"
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                onFocus={() => setIsExpanded(true)}
                className="min-h-[80px] resize-none border-0 p-4 text-lg placeholder:text-muted-foreground/70 focus-visible:ring-0 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors duration-200"
                style={{ boxShadow: "none" }}
              />

              {isExpanded && (
                <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                  <Card className="border-border/30 bg-muted/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-foreground/90">Add to your post</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-12 flex-col gap-1 hover:bg-primary/10 hover:text-primary transition-all duration-200 group"
                        >
                          <ImageIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Photo</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-12 flex-col gap-1 hover:bg-chart-2/10 hover:text-chart-2 transition-all duration-200 group"
                        >
                          <VideoIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Video</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-12 flex-col gap-1 hover:bg-chart-3/10 hover:text-chart-3 transition-all duration-200 group"
                        >
                          <SmileIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Feeling</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-12 flex-col gap-1 hover:bg-chart-4/10 hover:text-chart-4 transition-all duration-200 group"
                        >
                          <UsersIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Tag</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-12 flex-col gap-1 hover:bg-chart-5/10 hover:text-chart-5 transition-all duration-200 group"
                        >
                          <MapPinIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Location</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-12 flex-col gap-1 hover:bg-destructive/10 hover:text-destructive transition-all duration-200 group"
                        >
                          <CalendarIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Event</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Button
                    onClick={handlePost}
                    disabled={!postText.trim()}
                    className="w-full h-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Share Post
                  </Button>
                </div>
              )}

              {!isExpanded && postText && (
                <Button
                  onClick={handlePost}
                  className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold px-8 h-10 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Share
                </Button>
              )}
            </div>
          </div>

          {!isExpanded && (
            <>
              <Separator className="my-4 bg-border/50" />
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="ghost"
                  className="flex items-center justify-center gap-3 py-3 hover:bg-primary/5 hover:text-primary transition-all duration-200 group"
                  onClick={() => setIsExpanded(true)}
                >
                  <ImageIcon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Photo/Video</span>
                </Button>
                <Button
                  variant="ghost"
                  className="flex items-center justify-center gap-3 py-3 hover:bg-chart-3/5 hover:text-chart-3 transition-all duration-200 group"
                  onClick={() => setIsExpanded(true)}
                >
                  <SmileIcon className="h-5 w-5 text-chart-3 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Feeling/Activity</span>
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

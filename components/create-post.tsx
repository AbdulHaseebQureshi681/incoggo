"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ImageIcon, SmileIcon, MapPinIcon, UsersIcon, VideoIcon, CalendarIcon, Loader2 } from "lucide-react"
import { useSession } from "next-auth/react"
import { useForm } from "react-hook-form"
import { toast } from "react-hot-toast";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "@/store/dashboardHandler";

export function CreatePost() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
    const { data: session } = useSession();
    const { register, handleSubmit, formState: { errors }, reset, watch } = useForm({
      defaultValues: {
        content: '',
        file: null,
        video: null,
      }
    });
    const { uploadPost } = useAuthStore();
    const watchedContent = watch("content");
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        
        const isVideo = file.type.startsWith('video/');
        const isImage = file.type.startsWith('image/');
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const result = e.target?.result as string;
            if (isVideo) {
                setVideoPreview(result);
                setFilePreview(null);
                setMediaType('video');
            } else if (isImage) {
                setFilePreview(result);
                setVideoPreview(null);
                setMediaType('image');
            }
        };
        reader.readAsDataURL(file);
    };
    
    const onSubmit = async (data: any) => {
        const { content, file, video } = data;
        setIsSubmitting(true);

        console.log("Form data:", data); // Debug log
        console.log("Session:", session); // Debug log
        console.log("File:", file); // Debug log
        console.log("Video:", video); // Debug log
        console.log("Media type:", mediaType); // Debug log
        
        const user = (session?.user as any)?._id || (session?.user as any)?.id; // Try both _id and id
        
        // Validation
        if (!content?.trim()) {
            toast.error("Please write some content");
            setIsSubmitting(false);
            return;
        }
        
        if (!user) {
            toast.error("User not found. Please log in again.");
            setIsSubmitting(false);
            return;
        }

        try {
            // Send separate image and video fields
            const postData = {
                content,
                image: file || null,      // Send image file if exists
                video: video || null,      // Send video file if exists
                mediaType: mediaType,      // 'image' or 'video'
                user
            };
            
            console.log("Sending post data:", postData); // Debug log
            
            const result = await uploadPost(postData);
            console.log("Upload result:", result); // Debug log
            
            reset();
            toast.success("Post uploaded successfully");
            setFilePreview(null);
            setVideoPreview(null);
            setMediaType(null);
            setIsExpanded(false);
        } catch (error) {
            console.error("Upload error:", error);
            toast.error("Failed to upload post. Please try again.");
        }
          finally {
            setIsSubmitting(false);
          }
    }
    
  return (
    <div className="w-full max-w-xl mx-auto">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="px-6">
          <div className="flex items-start gap-4">
            <Avatar className="w-12 h-12 ring-2 ring-primary/20 ring-offset-2 ring-offset-background">
              {session?.user?.image ? (
                <AvatarImage src={session.user.image} alt={session.user.name || "User"} />
              ) : (
                <AvatarImage src="/diverse-user-avatars.png" alt="User" />
              )}
              <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground font-bold text-lg">
                {session?.user?.name ? session.user.name.charAt(0) : "U"}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <Textarea
                placeholder="What's happening?"
                {...register("content")}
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
                          className="h-12 flex-col gap-1 hover:bg-primary/10 hover:text-primary transition-all duration-200 group relative"
                        >
                          <ImageIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Photo</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            {...register("file", { onChange: handleFileChange })}
                          />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-12 flex-col gap-1 hover:bg-chart-2/10 hover:text-chart-2 transition-all duration-200 group relative"
                        >
                          <VideoIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                          <span className="text-xs">Video</span>
                          <input 
                            type="file" 
                            accept="video/*" 
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            {...register("video", { onChange: handleFileChange })}
                          />
                        </Button>
                      
                        
                       
                       
                      </div>
                    </CardContent>
                  </Card>

                  {(filePreview || videoPreview) && (
                    <Card className="border-border/30 bg-muted/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-foreground/90">
                            {mediaType === 'video' ? 'Video Preview' : 'Image Preview'}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setFilePreview(null);
                              setVideoPreview(null);
                              setMediaType(null);
                            }}
                            className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive"
                          >
                            ×
                          </Button>
                        </div>
                        {mediaType === 'video' && videoPreview ? (
                          <video 
                            src={videoPreview} 
                            controls
                            className="max-h-48 w-full rounded-lg"
                          />
                        ) : (
                          <img 
                            src={filePreview || ''} 
                            alt="Preview" 
                            className="max-h-48 w-full object-cover rounded-lg"
                          />
                        )}
                      </CardContent>
                    </Card>
                  )}

                  <Button
                    onClick={handleSubmit(onSubmit)}
                    disabled={!watchedContent?.trim() || isSubmitting}
                    className="w-full h-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sharing...</>
                    ) : (
                      "Share Post"
                    )}
                  </Button>
                </div>
              )}

              {!isExpanded && watchedContent && (
                <Button
                    onClick={handleSubmit(onSubmit)}
                    disabled={!watchedContent?.trim() || isSubmitting} 
                    className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold px-8 h-10 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Share
                </Button>
              )}
            </div>
          </div>

          {!isExpanded && (
            <>
              <Separator className="my-4 bg-border/50" />
              <div className="flex items-center justify-around text-sm text-foreground/70">
                <Button
                  variant="ghost"
                  className="flex items-center justify-center gap-3 py-3 hover:bg-primary/5 hover:text-primary transition-all duration-200 group"
                  onClick={() => setIsExpanded(true)}
                >
                  <ImageIcon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Photo/Video</span>
                </Button>
              
              </div>
            </>
          )}
        </CardContent>
      </Card>
      <Toaster />
    </div>
  )
}
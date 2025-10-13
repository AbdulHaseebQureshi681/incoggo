import { NextResponse } from "next/server";
import connectDb from "@/db/connectDb";
import Post from "@/models/Post";
import { validateAndReencodeImage, uploadToImgBB } from "@/utils/imageuploading";
import AWS from 'aws-sdk';
import { putObject } from "@/utils/putobject";
export const POST = async (req) => {
    try {
        console.log("=== UPLOAD POST API CALLED ===");
        
        // Check database connection
        await connectDb();
        console.log("✅ Database connected");
        
        const form = await req.formData();
        console.log("✅ Form data parsed");
        
        const content = form.get('content') || undefined;
        const image = form.get('image') || undefined;
        const video = form.get('video') || undefined;
        const user = form.get('user') || undefined;
        
        console.log("API received:", { 
            content: content ? content.substring(0, 50) + "..." : null, 
            imageSize: image?.size, 
            user 
        });
        
        // Validation
        if (!content || !user) {
            console.log("❌ Validation failed:", { hasContent: !!content, hasUser: !!user });
            return NextResponse.json({ error: "Content and user are required" }, { status: 400 });
        }
        
        console.log("✅ Validation passed");

        // Handle optional image/video uploads
        let profileImageUrl = null;
        let videoUrl = null;
        const profileFile = form.get('image');
        const videoFile = form.get('video');

        try {
            // Handle image upload
            if (profileFile && typeof profileFile === 'object' && profileFile.size > 0) {
                console.log("📸 Uploading image...");
                const processed = await validateAndReencodeImage(profileFile, profileFile.name || 'post-image');
                profileImageUrl = await uploadToImgBB(processed, profileFile.name || 'post-image');
                console.log("✅ Image uploaded:", profileImageUrl);
            } 
            
            // Handle video upload
            if (videoFile && typeof videoFile === 'object' && videoFile.size > 0) {
                console.log("🎥 Uploading video...");
                const videoFileName = `${Date.now()}-${videoFile.name}`;
                const uploadResult = await putObject(videoFile, 'videos');
                videoUrl = uploadResult.url; // Extract URL from returned object
                console.log("✅ Video uploaded:", videoUrl);
            }
        } catch (e) {
            console.error('❌ Media upload failed:', e.message);
            // Don't fail the whole post if media upload fails
        }

        const obj = {
            content,
            image: profileImageUrl,
            user,
            video: videoUrl
        }

        
        console.log("📝 Creating post with:", obj);
        const post = await Post.create(obj);
        
        return NextResponse.json({ post, message: "Post created successfully" }, { status: 201 });
        
    } catch (error) {
        console.error("💥 FULL ERROR:", error);
        console.error("💥 ERROR STACK:", error.stack);
        return NextResponse.json({ 
            error: error.message,
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        }, { status: 500 });
    }
}
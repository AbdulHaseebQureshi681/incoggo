import s3Client from "./s3.js";
import { PutObjectCommand } from "@aws-sdk/client-s3";

export const putObject = async (file, folder = 'videos') => {
    try {
        // Convert File to Buffer for S3 upload
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        
        const params = {
            Bucket: process.env.NEXT_PUBLIC_BUCKET_NAME,
            Key: `${folder}/${Date.now()}-${file.name}`,
            Body: buffer, // Use Buffer instead of File object
            ContentType: file.type,
        };

        const command = new PutObjectCommand(params);
        const data = await s3Client.send(command);
        
        // Construct the public URL for the uploaded file
        const url = `https://${params.Bucket}.s3.${process.env.NEXT_PUBLIC_REGION}.amazonaws.com/${params.Key}`;
        
        console.log("✅ S3 upload successful:", { url, key: params.Key });
        return { url, key: params.Key };
    } catch (error) {
        console.error("❌ Error uploading to S3:", error);
        throw error;
    }
};
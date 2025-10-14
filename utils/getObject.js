import s3Client from "./s3"
import { GetObjectCommand } from "@aws-sdk/client-s3";
export const getObject = async (key) => {
try{
    params ={
        Bucket: process.env.NEXT_PUBLIC_BUCKET_NAME,
        Key: key
    }
    let command = new GetObjectCommand(params)
    let data = await s3Client.send(command)
    if(data.$metadata.httpStatusCode !== 200){
        throw new Error("Failed to get object from S3")
    }
    return data.Body

}
catch(error){
    console.error("❌ Error getting object from S3:", error);
    throw error;
}
}
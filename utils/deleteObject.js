import s3Client from "./s3";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
export const deleteObject = async (key) => {
    try {
        const params = {
            Bucket: process.env.NEXT_PUBLIC_BUCKET_NAME,
            Key: key
         };
        if(!key) {
            throw new Error("Key is required to delete an object");
        }
        const command = new DeleteObjectCommand(params);
        const data = await s3Client.send(command);

        if(data.$metadata.httpStatusCode !== 204) {
            return {status:400 , data}
        }
        return {status:200}
    } catch (error) {
        
    }
}
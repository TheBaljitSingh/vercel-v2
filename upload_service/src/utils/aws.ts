import fs from 'fs';
import path from 'path';
import { PutObjectCommand, S3 } from "@aws-sdk/client-s3";

class S3Service {

  //https://phase2-meetmux-asia.s3.ap-south-1.amazonaws.com/Notification/id24c/app.ts
  

  private bucketName: string;
  private s3: S3;

  
  constructor() {
    this.bucketName = process.env.AWS_BUCKET_NAME!;

    this.s3 = new S3({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
  }

  async uploadFile(fileName: string, localFilePath: string) {
    try {
      const fileContent = fs.readFileSync(localFilePath);

      console.log(fileName);
      const command = new PutObjectCommand({
        Bucket: this.bucketName,
        Key: 'Notification/Test/'+fileName.replace(/\\/g,'/'), // S3 object key // replace \ char with /: for windlow local path
        Body: fileContent,
      });

      const response = await this.s3.send(command);
      console.log("Upload successful:", response);
      return response;
    } catch (error) {
      console.error("Error while uploading to S3:", error);
      throw error;
    }
  }
}

export default S3Service;

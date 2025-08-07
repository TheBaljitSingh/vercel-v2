import express from "express";
import { GetObjectCommand, S3 } from "@aws-sdk/client-s3";
import dotenv from "dotenv"
dotenv.config();

const app = express();

const s3 = new S3({
    region: process.env.AWS_REGION!,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID! ,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    }
})

console.log(process.env.AWS_BUCKET);

app.get("/", async(req, res)=>{
    // id. example.com
    // const host = req.hostname;
    // const id = host.split('.')[0];
    const id = "a2267";
    const filePath = "index.html";

    // given on this id and filePaht extrace the react app and give to user



    const command = new GetObjectCommand({
        Bucket:process.env.AWS_BUCKET!,
        Key:`Notification/Test/dist/${id}/${filePath}`
    })
    const contents = await s3.send(command);
    console.log(contents);


    const type = filePath.endsWith('html')?"text/html":filePath.endsWith('css') ? "text/css": "application/javascript";

    res.set("Content-Type", type);  
    res.send(contents.Body);

   
})

app.listen(3000, ()=>{
      console.log(`Server running at http://localhost:${3000}`);

});

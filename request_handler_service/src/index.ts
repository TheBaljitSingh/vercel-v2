import express, { response } from "express";
import { S3 } from "@aws-sdk/client-s3";

const app = express();

const s3 = new S3({
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    }
})


app.get("/*splat", async(req, res)=>{
    // id. example.com
    const host = req.hostname;
    const id = host.split('.')[0];
    const filePath = req.path;

    // given on this id and filePaht extrace the react app and give to user
    const contents = await s3.getObject({
        Bucket:process.env.AWS_BUCKET,
        Key:`dist/${id}/${filePath}`

    }).promise(); // check why it is failings

    const type = filePath.endsWith('html')?"text/html":filePath.endsWith('css') ? "text/css": "application/javascript";

    res.set("Content-Type", type);  
    res.send(contents.Body);

   
})

app.listen(3001, ()=>{
      console.log(`Server running at http://localhost:${3001}`);

});

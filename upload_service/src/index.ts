import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import { simpleGit} from 'simple-git';

import {generate} from "./utils/generate.js"
import { getAllFiles } from "./file.js";
import path from 'path';
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import s3Service from "./utils/aws.js"
import {publisher, subscriber} from "./radis.js"

dotenv.config();
const s3 = new s3Service();

const app = express();

//middleware
app.use(cors());
app.use(express.json());


// use simple git to clone repo into a new folder /out/id

const git = simpleGit();



app.post("/deploy",  async(req, res)=>{
    const {repoUrl} = req.body;
    const {id }= req.body;
    if(!repoUrl){
        return res.json({message:"github repo link is required"});
    }
    
    // const id = generate();
    
    //use this absolute path 
    const response = await git.clone(repoUrl, path.join(__dirname, `./output/${id}`));

    // ['baljit/user/project/vercel/output/rnd123/app.tsx', ''];
    // Iterate over the array and upload one by one on s3
    const files = getAllFiles(path.join(__dirname,`./output/${id}`)); // it will take from the build directory(dist)

    //--------------------> promisify this when you are uploading file or user setTimeout
    files.forEach( async (file)=>{ 
        //user/baljit/project/verce/output/rand123.app.tsx
        await s3.uploadFile(file.slice(__dirname.length+1), file) 
        // fileName, localFilePath
        // output/rand123.app.tsx, user/baljit/project/verce/output/rand123.app.tsx
        console.log(file);
    })

    //after uploading push the id to queue so the other services use it and process further
    await publisher.lPush('build-queue', id);
    await publisher.hSet("status", id, "uploaded"); // maintaining status
    //to get status use like this : await publsher.hGet("status", id);
    res.json({ 
        url: repoUrl,
        id
    });
})

app.get("/status", async (req, res)=>{
    const {id} =req.query;
    if(!id){
        return res.json({
            message:"Please provide the id"
        })
    }
    const status = await subscriber.hGet("status", id as string);

    return res.json({
        message:`current status is ${status}`   
    });

})

app.get("/", (req, res)=>{
    return res.send(`your web app vercel`);
})

app.listen(3000);
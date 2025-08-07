import { GetObjectCommand, ListObjectsV2Command, PutObjectCommand, S3 } from "@aws-sdk/client-s3";
import { Readable } from "stream";
import path from "path";
import fs from "fs"
import dotenv from "dotenv";
dotenv.config();
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const s3 = new S3({
    region: process.env.AWS_REGION!,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    }
})

export async function downloadS3Folder(prefix: string){
    // 5d007/output
    console.log("calling the downloads3 folder");

    const listCommand = new ListObjectsV2Command({
        Bucket:process.env.AWS_BUCKET_NAME!,
        Prefix:'Notification/Test'+prefix
    })

    const allFiles = await s3.send(listCommand);

    console.log(allFiles);

    // [output/as3f/index.html,output/asdf/index.html]
    const allPromise = (allFiles.Contents || []).map(async ({Key})=>{
        if(!Key) return;
        console.log("key: ", Key); // Notification/Test/output/Id:{12267}/...files
        // /output/as3dfsc/app.ts
        // return new Promise<void>((resolve, reject)=>{
            const newKey = Key.replace("Notification/Test", ''); // using for custom s3 folder configuration slice upto Notification/Test
            console.log("newKey", newKey);
            const finalOutputPath = path.join(__dirname, newKey); //dist/output/123jd3
            console.log("finalOutputPath: ",finalOutputPath);
            const dirName = path.dirname(finalOutputPath);
            
            if(!fs.existsSync(dirName)){
                fs.mkdirSync(dirName,{
                    recursive:true
                });
            }

            const getObjectCommand = new GetObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME!,
                Key,
            });
            const {Body} = await s3.send(getObjectCommand);

            const outputFile = fs.createWriteStream(finalOutputPath);
            const readable = Body as Readable;

            await new Promise<void>((resolve, reject)=>{
                readable
                .pipe(outputFile)
                .on("finish", resolve)
                .on("error", reject);
            });
    });


       // it will wait for to download files to our local directory
   await Promise.all(allPromise?.filter(Boolean));


}

export async function copyFinalDist(id: string){
    const folderPath = path.join(__dirname, `../dist/output/${id}/dist`); // uploading the build on s3
    console.log("folder path"+folderPath);
    const allFiles = getAllFiles(folderPath);
    allFiles.forEach(file=>{
        //uploading to dist folder - that is build folder
        uploadFile(`dist/${id}/`+file.slice(folderPath.length+1), file); //doubt in path
    })
}


const  getAllFiles = (folderPath: string)=>{
    const response:string[] = [];

    const allFilesAndFolder = fs.readdirSync(folderPath);
    // this is synchronous, it will return the file name array, but it will stop any further execution of your code until the read process ends
    allFilesAndFolder.forEach(file=>{
        // console.log(file);
        const fullFilePath = path.join(folderPath, file);
        if(fs.statSync(fullFilePath).isDirectory()){
            //recurstion for folder
            response.push(...getAllFiles(fullFilePath));
        }else{
            response.push(fullFilePath);
        }
        
    })

    return response;


}

const uploadFile = (fileName: string, localFilePath: string)=> {
    try {
      const fileContent = fs.readFileSync(localFilePath);

      const command = new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: 'Notification/Test/'+fileName.replace(/\\/g,'/'), // S3 object key
        Body: fileContent,
      });

      const response =  s3.send(command);

      console.log("Upload successful:", response);
      return response;
    } catch (error) {
      console.error("Error while uploading to S3:", error);
      throw error;
    }
  }
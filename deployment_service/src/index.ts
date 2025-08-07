//get the queue, fetch from the s3 react apps and then deploye it and send the url of it
import dotenv from "dotenv";
import { createClient } from "redis";
const subscriber = createClient();
const publisher = createClient();
import {copyFinalDist, downloadS3Folder} from './aws.js';
import { buildProject } from "./utils/build.js";

await subscriber.connect(); //localhost:port
await publisher.connect();
dotenv.config();



async function main(){

    console.log(process.env.AWS_REGION);
    while(1){
        const response = await subscriber.brPop('build-queue', 0);
        console.log(response);
        const id = response?.element;
        if(!id){
            console.log("id is not there");
            return;
        }

        await downloadS3Folder(`/output/${id}`);
        await buildProject(id); // to use await use promise for better
        await copyFinalDist(id);

        await publisher.hSet("status", id, "deployed"); // maintaining status
        console.log("deployed");

    }
}
main(); 
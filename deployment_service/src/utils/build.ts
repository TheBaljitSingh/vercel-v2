// spawn() creates the child process asynchronously, meaning it does not block the
// Node.js event loop while the child process runs. This allows your Node.js application
// to continue executing other tasks simultaneously.

import {exec, spawn} from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


//in future make this in contanarize
export function buildProject(id: string){
    return new Promise((resolve)=>{
        const child = exec(`cd ${path.join(__dirname, `output/${id}`)} && npm install && npm run`)

        child.stdout?.on('data', function(data){
            console.log('stdout:'+data);
        })
        child.stderr?.on("data", function(data){
            console.log('stderr: '+ data);
        })
        child.on("close", function(code){
            resolve("");
        })

    })

}
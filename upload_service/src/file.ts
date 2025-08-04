import fs from 'fs';
import path from 'path';



export const getAllFiles = (folderPath: string)=>{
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
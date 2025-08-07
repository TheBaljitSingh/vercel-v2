1. **Client Service:**  
   → User enters GitHub repo URL → Sends request to Deploy Service



2. **Upload Service:**  
   → clone the given repo url to locally and upload to AWS S3
   → add the id in redis queue
   ---
   → it will also handle to check the status deployment
   

3. **Deploy Service:**  
   → get the queued id and download s3 folder of id, build the project locally and upload the build to AWS S3


4. **Request Handler:**   
   → Use to get the deployed application access
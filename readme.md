1. **Client Service:**  
   → User enters GitHub repo URL → Sends request to Deploy Service

2. **Upload Service:**
   → clone the given repo url to locally and upload to AWS S3
   → add the id in redis queue  
   #
   → it will also handle to check the status of deployment
   
4. **Deploy Service:**  
   → get the queued id and download s3 folder of id, build the project locally and upload the build to AWS S3


5. **Request Handler:**   
   → Use to get the deployed application access

<img width="1919" height="927" alt="Screenshot 2025-08-08 003243" src="https://github.com/user-attachments/assets/8092de56-241a-4c10-a634-d525bb827e78" />
<img width="1918" height="921" alt="Screenshot 2025-08-08 003252" src="https://github.com/user-attachments/assets/b1e4c82d-1ad4-4995-92b4-7c4ca344b31d" />

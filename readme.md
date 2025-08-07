1. **Client Service:**  
   → User enters GitHub repo URL → Sends request to Deploy Service

2. **Deploy Service:**  
   → Clones repo → Builds project → Sends built folder to Upload Service

3. **Upload Service:**  
   → Uploads build folder to AWS S3 → Returns hosted URL

4. **Status Service:** *(Optional)*  
   → Tracks build & deployment status (uses Redis)
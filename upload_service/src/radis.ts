import { createClient } from "redis";
const publisher = createClient();
// {    
// url: "redis://localhost:6379" // or redis://<EC2-IP>:6379
// }

const subscriber = createClient();
publisher.on('error', (err)=>{
    console.log("Redis client error", err);
});



await publisher.connect();

await subscriber.connect();

export {publisher, subscriber};